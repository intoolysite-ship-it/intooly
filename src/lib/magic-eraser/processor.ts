import * as ort from 'onnxruntime-web';

const MODEL_URL = '/models/lama-512-int8.onnx';
const ORT_WASM_PATH =
  'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.0-dev.20260918-bc8e7ed75/dist/';

const SIZE = 512;
const PLANE = SIZE * SIZE;

let session: ort.InferenceSession | null = null;
let loadingPromise: Promise<ort.InferenceSession> | null = null;

export type ProcessingProgress = (message: string) => void;

function reflectIndex(index: number, size: number): number {
  if (size <= 1) return 0;
  const period = 2 * (size - 1);
  const value = ((index % period) + period) % period;
  return value < size ? value : period - value;
}

function loadModel(): Promise<ort.InferenceSession> {
  if (session) return Promise.resolve(session);
  if (loadingPromise) return loadingPromise;

  loadingPromise = (async () => {
    try {
      ort.env.wasm.wasmPaths = ORT_WASM_PATH;
      ort.env.wasm.numThreads = 1;
      ort.env.wasm.simd = true;
      ort.env.wasm.proxy = false;

      const loaded = await ort.InferenceSession.create(MODEL_URL, {
        executionProviders: ['wasm'],
        graphOptimizationLevel: 'all',
      });

      if (!loaded.inputNames.length || !loaded.outputNames.length) {
        await loaded.release();
        throw new Error('بنية نموذج المعالجة غير صالحة.');
      }

      session = loaded;
      return loaded;
    } catch (error) {
      loadingPromise = null;
      throw error;
    }
  })();

  return loadingPromise;
}

export function isMagicEraserModelLoaded(): boolean {
  return session !== null;
}

export async function processMagicEraserImage(
  original: HTMLImageElement,
  maskCanvas: HTMLCanvasElement,
  onProgress?: ProcessingProgress
): Promise<Blob> {
  if (!original.complete || !original.naturalWidth || !original.naturalHeight) {
    throw new Error('الصورة الأصلية غير جاهزة للمعالجة.');
  }

  const width = original.naturalWidth;
  const height = original.naturalHeight;

  if (maskCanvas.width !== width || maskCanvas.height !== height) {
    throw new Error('أبعاد القناع لا تطابق أبعاد الصورة.');
  }

  const maskCheck = maskCanvas.getContext('2d', { willReadFrequently: true });
  if (!maskCheck) throw new Error('تعذر قراءة قناع التحديد.');

  const maskData = maskCheck.getImageData(0, 0, width, height);
  let hasSelection = false;

  for (let i = 3; i < maskData.data.length; i += 4) {
    if (maskData.data[i] > 10) {
      hasSelection = true;
      break;
    }
  }

  if (!hasSelection) {
    throw new Error('حدد العنصر الذي تريد إزالته أولًا.');
  }

  onProgress?.('جارٍ تجهيز الصورة والقناع...');

  const scale = Math.min(SIZE / width, SIZE / height);
  const targetWidth = Math.max(1, Math.round(width * scale));
  const targetHeight = Math.max(1, Math.round(height * scale));
  const left = Math.floor((SIZE - targetWidth) / 2);
  const top = Math.floor((SIZE - targetHeight) / 2);

  const resizedCanvas = document.createElement('canvas');
  resizedCanvas.width = targetWidth;
  resizedCanvas.height = targetHeight;

  const resizedContext = resizedCanvas.getContext('2d', {
    willReadFrequently: true,
  });
  if (!resizedContext) throw new Error('تعذر تجهيز الصورة.');

  resizedContext.drawImage(original, 0, 0, targetWidth, targetHeight);
  const resized = resizedContext.getImageData(
    0, 0, targetWidth, targetHeight
  );

  const resizedMaskCanvas = document.createElement('canvas');
  resizedMaskCanvas.width = targetWidth;
  resizedMaskCanvas.height = targetHeight;

  const resizedMaskContext = resizedMaskCanvas.getContext('2d', {
    willReadFrequently: true,
  });
  if (!resizedMaskContext) throw new Error('تعذر تجهيز القناع.');

  resizedMaskContext.imageSmoothingEnabled = false;
  resizedMaskContext.drawImage(
    maskCanvas, 0, 0, targetWidth, targetHeight
  );

  const resizedMask = resizedMaskContext.getImageData(
    0, 0, targetWidth, targetHeight
  );

  const inputData = new Float32Array(4 * PLANE);

  for (let y = 0; y < SIZE; y++) {
    const insideY = y >= top && y < top + targetHeight;
    const sourceY = reflectIndex(y - top, targetHeight);

    for (let x = 0; x < SIZE; x++) {
      const inside =
        insideY && x >= left && x < left + targetWidth;

      const sourceX = reflectIndex(x - left, targetWidth);
      const sourceIndex = (sourceY * targetWidth + sourceX) * 4;
      const targetIndex = y * SIZE + x;

      const maskIndex =
        ((y - top) * targetWidth + (x - left)) * 4;

      const selected =
        inside && resizedMask.data[maskIndex] > 127 ? 1 : 0;

      const keep = 1 - selected;

      inputData[targetIndex] =
        (resized.data[sourceIndex] / 255) * keep;
      inputData[PLANE + targetIndex] =
        (resized.data[sourceIndex + 1] / 255) * keep;
      inputData[2 * PLANE + targetIndex] =
        (resized.data[sourceIndex + 2] / 255) * keep;
      inputData[3 * PLANE + targetIndex] = selected;
    }
  }

  onProgress?.('جارٍ تحميل نموذج الذكاء الاصطناعي...');

  const model = await loadModel();

  onProgress?.('جارٍ إزالة العنصر باستخدام الذكاء الاصطناعي...');

  const tensor = new ort.Tensor('float32', inputData, [
    1, 4, SIZE, SIZE,
  ]);

  const outputs = await model.run({
    [model.inputNames[0]]: tensor,
  });

  const output = outputs[model.outputNames[0]]?.data;

  if (!(output instanceof Float32Array) || output.length < 3 * PLANE) {
    throw new Error('نوع بيانات خرج النموذج غير متوقع أو النتيجة غير مكتملة.');
  }

  const cropCanvas = document.createElement('canvas');
  cropCanvas.width = targetWidth;
  cropCanvas.height = targetHeight;

  const cropContext = cropCanvas.getContext('2d');
  if (!cropContext) throw new Error('تعذر تجهيز الصورة الناتجة.');

  const generated = cropContext.createImageData(
    targetWidth, targetHeight
  );

  for (let y = 0; y < targetHeight; y++) {
    for (let x = 0; x < targetWidth; x++) {
      const source = (y + top) * SIZE + (x + left);
      const target = (y * targetWidth + x) * 4;

      generated.data[target] = Math.round(
        Math.max(0, Math.min(1, output[source])) * 255
      );
      generated.data[target + 1] = Math.round(
        Math.max(0, Math.min(1, output[PLANE + source])) * 255
      );
      generated.data[target + 2] = Math.round(
        Math.max(0, Math.min(1, output[2 * PLANE + source])) * 255
      );
      generated.data[target + 3] = 255;
    }
  }

  cropContext.putImageData(generated, 0, 0);

  onProgress?.('جارٍ إعادة الصورة إلى دقتها الأصلية...');

  const outputCanvas = document.createElement('canvas');
  outputCanvas.width = width;
  outputCanvas.height = height;

  const outputContext = outputCanvas.getContext('2d', {
    willReadFrequently: true,
  });
  if (!outputContext) throw new Error('تعذر إنشاء الصورة النهائية.');

  outputContext.drawImage(cropCanvas, 0, 0, width, height);

  const finalImage = outputContext.getImageData(0, 0, width, height);

  const originalCanvas = document.createElement('canvas');
  originalCanvas.width = width;
  originalCanvas.height = height;

  const originalContext = originalCanvas.getContext('2d', {
    willReadFrequently: true,
  });
  if (!originalContext) throw new Error('تعذر قراءة الصورة الأصلية.');

  originalContext.drawImage(original, 0, 0);
  const originalData = originalContext.getImageData(
    0, 0, width, height
  );

  for (let i = 0; i < width * height; i++) {
    const pixel = i * 4;

    if (maskData.data[pixel + 3] <= 10) {
      finalImage.data[pixel] = originalData.data[pixel];
      finalImage.data[pixel + 1] = originalData.data[pixel + 1];
      finalImage.data[pixel + 2] = originalData.data[pixel + 2];
      finalImage.data[pixel + 3] = originalData.data[pixel + 3];
    }
  }

  outputContext.putImageData(finalImage, 0, 0);

  onProgress?.('جارٍ تجهيز ملف التنزيل...');

  return new Promise<Blob>((resolve, reject) => {
    outputCanvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('تعذر تصدير الصورة الناتجة.'));
    }, 'image/png');
  });
}

