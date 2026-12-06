'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type PointerEvent,
} from 'react';
import Link from 'next/link';
import {
  Upload,
  ImagePlus,
  Eraser,
  Undo2,
  Redo2,
  RotateCcw,
  Download,
  Sparkles,
  LoaderCircle,
  ShieldCheck,
  X,
  Brush,
  AlertCircle,
  ArrowRight,
  ZoomIn,
  ZoomOut,
  Hand,
} from 'lucide-react';
import {
  processMagicEraserImage,
  isMagicEraserModelLoaded,
} from '@/lib/magic-eraser/processor';

type HistoryEntry = ImageData;

const MAX_FILE_SIZE = 15 * 1024 * 1024;
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_IMAGE_PIXELS = 6_000_000;
const MAX_IMAGE_DIMENSION = 6000;
const MAX_HISTORY = 20;
const MAX_HISTORY_BYTES = 96 * 1024 * 1024;

export default function MagicEraserPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement>(null);
  const historyRef = useRef<HistoryEntry[]>([]);
  const historyIndexRef = useRef(-1);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const originalUrlRef = useRef<string | null>(null);
  const workingUrlRef = useRef<string | null>(null);
  const resultUrlRef = useRef<string | null>(null);

  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [imageName, setImageName] = useState('');
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  const [brushSize, setBrushSize] = useState(36);
  const [zoom, setZoom] = useState(1);
  const [isPanning, setIsPanning] = useState(false);
  const [historyVersion, setHistoryVersion] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState('');
  const [remaining, setRemaining] = useState<number | null>(null);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const canUndo = historyIndexRef.current > 0;
  const canRedo = historyIndexRef.current < historyRef.current.length - 1;

  useEffect(() => {
    setModelLoaded(isMagicEraserModelLoaded());
  }, []);

  useEffect(() => {
    return () => {
      const urls = new Set([
        originalUrlRef.current,
        workingUrlRef.current,
        resultUrlRef.current,
      ]);

      urls.forEach((url) => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, []);

  const saveHistory = useCallback(() => {
    const canvas = maskCanvasRef.current;
    const context = canvas?.getContext('2d', { willReadFrequently: true });
    if (!canvas || !context) return;

    const snapshot = context.getImageData(0, 0, canvas.width, canvas.height);
    const next = historyRef.current.slice(0, historyIndexRef.current + 1);
    next.push(snapshot);

    let historyBytes = next.reduce((total, entry) => total + entry.data.byteLength, 0);

    while (
      next.length > 1 &&
      (next.length > MAX_HISTORY || historyBytes > MAX_HISTORY_BYTES)
    ) {
      const removed = next.shift()!;
      historyBytes -= removed.data.byteLength;
    }

    historyRef.current = next;
    historyIndexRef.current = next.length - 1;
    setHistoryVersion((value) => value + 1);
  }, []);

  const restoreHistory = useCallback((index: number) => {
    const canvas = maskCanvasRef.current;
    const context = canvas?.getContext('2d');
    const snapshot = historyRef.current[index];

    if (!canvas || !context || !snapshot) return;

    context.putImageData(snapshot, 0, 0);
    historyIndexRef.current = index;
    setHistoryVersion((value) => value + 1);
  }, []);

  const undo = useCallback(() => {
    if (historyIndexRef.current > 0) {
      restoreHistory(historyIndexRef.current - 1);
    }
  }, [restoreHistory]);

  const redo = useCallback(() => {
    if (historyIndexRef.current < historyRef.current.length - 1) {
      restoreHistory(historyIndexRef.current + 1);
    }
  }, [restoreHistory]);

  const clearMask = useCallback(() => {
    const canvas = maskCanvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    saveHistory();
    setError('');
  }, [saveHistory]);

  const handleFile = useCallback((file?: File) => {
    if (!file) return;

    setError('');

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError('صيغة الصورة غير مدعومة. استخدم JPG أو PNG أو WEBP.');
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError('حجم الصورة أكبر من 15 ميجابايت.');
      return;
    }

    const previousUrls = new Set([
      originalUrlRef.current,
      workingUrlRef.current,
      resultUrlRef.current,
    ]);

    previousUrls.forEach((url) => {
      if (url) URL.revokeObjectURL(url);
    });

    const url = URL.createObjectURL(file);
    originalUrlRef.current = url;
    workingUrlRef.current = url;
    resultUrlRef.current = null;

    setImageUrl(url);
    setZoom(1);
    setIsPanning(false);
    setResultUrl(null);
    setImageName(file.name);
    setShowResult(false);
    setProgress('');
    setImageDimensions({ width: 0, height: 0 });
    historyRef.current = [];
    historyIndexRef.current = -1;
    setHistoryVersion((value) => value + 1);
  }, []);

  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleFile(event.target.files?.[0]);
    event.target.value = '';
  };

  const onImageLoad = useCallback(() => {
    const image = imageRef.current;
    const canvas = maskCanvasRef.current;

    if (!image || !canvas) return;

    const width = image.naturalWidth;
    const height = image.naturalHeight;

    if (
      width > MAX_IMAGE_DIMENSION ||
      height > MAX_IMAGE_DIMENSION ||
      width * height > MAX_IMAGE_PIXELS
    ) {
      if (originalUrlRef.current) {
        URL.revokeObjectURL(originalUrlRef.current);
        originalUrlRef.current = null;
      }

      setImageUrl(null);
      setImageName('');
      setImageDimensions({ width: 0, height: 0 });
      setError('أبعاد الصورة كبيرة جدًا. الحد الأقصى 6 ملايين بكسل، وبحد أقصى 6000 بكسل لكل ضلع.');
      return;
    }

    canvas.width = width;
    canvas.height = height;

    setImageDimensions({ width, height });

    const context = canvas.getContext('2d');
    context?.clearRect(0, 0, width, height);

    historyRef.current = [];
    historyIndexRef.current = -1;
    saveHistory();
  }, [saveHistory]);

  const getCanvasPoint = useCallback((event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = maskCanvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();

    return {
      x: Math.max(0, Math.min(canvas.width, (event.clientX - rect.left) * canvas.width / rect.width)),
      y: Math.max(0, Math.min(canvas.height, (event.clientY - rect.top) * canvas.height / rect.height)),
    };
  }, []);

  const drawSegment = useCallback((
    from: { x: number; y: number },
    to: { x: number; y: number }
  ) => {
    const canvas = maskCanvasRef.current;
    const context = canvas?.getContext('2d');

    if (!canvas || !context) return;

    const rect = canvas.getBoundingClientRect();
    const scale = canvas.width / rect.width;
    const width = Math.max(4, brushSize * scale);

    context.save();
    context.globalCompositeOperation = 'source-over';
    context.strokeStyle = 'rgba(255,255,255,0.85)';
    context.fillStyle = 'rgba(255,255,255,0.85)';
    context.lineWidth = width;
    context.lineCap = 'round';
    context.lineJoin = 'round';

    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
    context.stroke();

    context.beginPath();
    context.arc(to.x, to.y, width / 2, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }, [brushSize]);

  const onPointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (processing || !imageUrl) return;

    const point = getCanvasPoint(event);
    if (!point) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);

    drawingRef.current = true;
    lastPointRef.current = point;
    drawSegment(point, point);
  };

  const onPointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPointRef.current) return;

    event.preventDefault();

    const point = getCanvasPoint(event);
    if (!point) return;

    drawSegment(lastPointRef.current, point);
    lastPointRef.current = point;
  };

  const onPointerUp = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;

    drawingRef.current = false;
    lastPointRef.current = null;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    saveHistory();
  };

  const requestUsage = async (action: 'reserve' | 'complete' | 'cancel', reservationId?: string) => {
    if (process.env.NODE_ENV !== 'production') {
      return {
        success: true,
        ...(action === 'reserve' ? { reservationId: crypto.randomUUID() } : {}),
      };
    }

    const response = await fetch('/api/magic-eraser/usage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action,
        ...(reservationId ? { reservationId } : {}),
      }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok || !data?.success) {
      throw new Error(data?.error || 'تعذر التواصل مع خدمة المحاولات.');
    }

    return data as {
      success: boolean;
      reservationId?: string;
      remaining?: number;
      error?: string;
    };
  };

  const processImage = async () => {
    const image = imageRef.current;
    const mask = maskCanvasRef.current;

    if (!image || !mask || !imageDimensions.width) {
      setError('ارفع صورة أولاً.');
      return;
    }

    const context = mask.getContext('2d', { willReadFrequently: true });
    if (!context) {
      setError('تعذر قراءة التحديد.');
      return;
    }

    const pixels = context.getImageData(0, 0, mask.width, mask.height).data;
    let hasSelection = false;

    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] > 10) {
        hasSelection = true;
        break;
      }
    }

    if (!hasSelection) {
      setError('استخدم الفرشاة لتحديد الشيء الذي تريد إزالته أولاً.');
      return;
    }

    setProcessing(true);
    setError('');
    setProgress('جارٍ حجز المحاولة...');

    let reservationId: string | undefined;
    let reservationCompleted = false;

    try {
      const reservation = await requestUsage('reserve');

      if (!reservation.reservationId) {
        throw new Error('تعذر إنشاء حجز صالح للمحاولة.');
      }

      reservationId = reservation.reservationId;

      if (typeof reservation.remaining === 'number') {
        setRemaining(reservation.remaining);
      }

      setProgress('جارٍ تجهيز نموذج الذكاء الاصطناعي...');

      const blob = await processMagicEraserImage(
        image,
        mask,
        (message) => setProgress(message)
      );

      if (!(blob instanceof Blob) || blob.size === 0) {
        throw new Error('لم ينتج المحرك صورة صالحة.');
      }

      setProgress('جارٍ تأكيد نجاح المعالجة...');

      await requestUsage('complete', reservationId);
      reservationCompleted = true;

      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);

      const url = URL.createObjectURL(blob);
      resultUrlRef.current = url;

      setResultUrl(url);
      setShowResult(true);
      setModelLoaded(isMagicEraserModelLoaded());
      setProgress('اكتملت إزالة العنصر بنجاح.');
    } catch (processingError) {
      if (reservationId && !reservationCompleted) {
        try {
          await requestUsage('cancel', reservationId);
        } catch {
          // The reservation may have expired or already been cancelled.
        }
      }

      setError(
        processingError instanceof Error
          ? processingError.message
          : 'حدث خطأ أثناء المعالجة. حاول مرة أخرى.'
      );
      setProgress('');
    } finally {
      setProcessing(false);
    }
  };

  const downloadResult = async (format: 'png' | 'jpeg') => {
    if (!resultUrl) return;

    try {
      let downloadUrl = resultUrl;
      const extension = format === 'png' ? 'png' : 'jpg';

      if (format === 'jpeg') {
        const image = new Image();
        image.src = resultUrl;

        await new Promise<void>((resolve, reject) => {
          image.onload = () => resolve();
          image.onerror = () => reject(new Error('تعذر تجهيز الصورة للتنزيل.'));
        });

        const canvas = document.createElement('canvas');
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;

        const context = canvas.getContext('2d');
        if (!context) throw new Error('تعذر تجهيز الصورة للتنزيل.');

        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0);

        const blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (value) => value ? resolve(value) : reject(new Error('تعذر تحويل الصورة إلى JPG.')),
            'image/jpeg',
            0.95
          );
        });

        downloadUrl = URL.createObjectURL(blob);
      }

      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `${imageName.replace(/\.[^.]+$/, '') || 'magic-eraser'}-edited.${extension}`;
      document.body.appendChild(link);
      link.click();
      link.remove();

      if (format === 'jpeg') {
        URL.revokeObjectURL(downloadUrl);
      }
    } catch (downloadError) {
      setError(
        downloadError instanceof Error
          ? downloadError.message
          : 'تعذر تنزيل الصورة. حاول مرة أخرى.'
      );
    }
  };

  const continueEditing = async () => {
    if (!resultUrlRef.current) return;

    try {
      setError('');
      setProgress('');

      const response = await fetch(resultUrlRef.current);
      if (!response.ok) {
        throw new Error('تعذر تجهيز الصورة لمواصلة التعديل.');
      }

      const blob = await response.blob();
      if (!blob.size) {
        throw new Error('الصورة الناتجة غير صالحة.');
      }

      const nextUrl = URL.createObjectURL(blob);
      const previousWorkingUrl = workingUrlRef.current;

      if (
        previousWorkingUrl &&
        previousWorkingUrl !== originalUrlRef.current
      ) {
        URL.revokeObjectURL(previousWorkingUrl);
      }

      workingUrlRef.current = nextUrl;

      setImageDimensions({ width: 0, height: 0 });
      setImageUrl(nextUrl);
      setIsPanning(false);
      setShowResult(false);
    } catch (continueError) {
      setError(
        continueError instanceof Error
          ? continueError.message
          : 'تعذر مواصلة التعديل.'
      );
    }
  };

  const resetImage = () => {
    const urls = new Set([
      originalUrlRef.current,
      workingUrlRef.current,
      resultUrlRef.current,
    ]);

    urls.forEach((url) => {
      if (url) URL.revokeObjectURL(url);
    });

    originalUrlRef.current = null;
    workingUrlRef.current = null;
    resultUrlRef.current = null;

    setImageUrl(null);
    setZoom(1);
    setIsPanning(false);
    setResultUrl(null);
    setImageName('');
    setShowResult(false);
    setProgress('');
    setError('');
    setImageDimensions({ width: 0, height: 0 });
    historyRef.current = [];
    historyIndexRef.current = -1;
    setHistoryVersion((value) => value + 1);
  };

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 pb-16 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-7 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-orange-600">الرئيسية</Link>
          <span>/</span>
          <Link href="/tools/images" className="hover:text-orange-600">أدوات الصور</Link>
          <span>/</span>
          <span className="text-slate-800">إزالة الأشياء من الصور</span>
        </nav>

        <header className="mx-auto mb-9 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700">
            <Sparkles size={17} />
            ممحاة الصور بالذكاء الاصطناعي
          </div>

          <div className="mb-5 flex flex-row items-center justify-center gap-3 sm:gap-4">
            <img
              src="/images/magic-eraser-hero.webp"
              alt="إزالة الأشياء والعناصر غير المرغوبة من الصور بالذكاء الاصطناعي"
              width={1920}
              height={1080}
              fetchPriority="high"
              className="h-auto w-24 shrink-0 rounded-xl object-contain sm:w-32"
            />
            <h1 className="mb-0 text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              إزالة الأشياء من الصور
              <span className="mt-2 block text-orange-600">بسهولة وبدقة عالية</span>
            </h1>
          </div>

          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            احذف الأشخاص أو العناصر غير المرغوبة من صورك. حدّد ما تريد إزالته بالفرشاة،
            ودع الذكاء الاصطناعي يعيد بناء الخلفية تلقائياً.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={17} className="text-emerald-600" />
              معالجة الصور داخل متصفحك
            </span>
            <span className="hidden text-slate-300 sm:inline">•</span>
            <span>مجانية دون اشتراك</span>
            <span className="hidden text-slate-300 sm:inline">•</span>
            <span>10 عمليات ناجحة يومياً</span>
          </div>
        </header>

        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          {!imageUrl ? (
            <div className="p-5 sm:p-10">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(event: DragEvent<HTMLButtonElement>) => event.preventDefault()}
                onDrop={(event: DragEvent<HTMLButtonElement>) => {
                  event.preventDefault();
                  handleFile(event.dataTransfer.files?.[0]);
                }}
                className="flex min-h-72 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-orange-300 bg-orange-50/40 px-5 py-10 text-center transition hover:border-orange-500 hover:bg-orange-50"
              >
                <span className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                  <ImagePlus size={38} />
                </span>
                <span className="text-xl font-bold">اختر صورة لبدء التعديل</span>
                <span className="mt-2 text-sm text-slate-500">اسحب صورة إلى هذه المنطقة أو اضغط لاختيار ملف</span>
                <span className="mt-4 rounded-xl bg-orange-600 px-6 py-3 font-bold text-white shadow-sm">
                  <span className="inline-flex items-center gap-2">
                    <Upload size={18} />
                    رفع صورة
                  </span>
                </span>
                <span className="mt-4 text-xs text-slate-400">JPG و PNG و WEBP — حتى 15 ميجابايت</span>
              </button>
            </div>
          ) : (
            <div className="p-4 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-bold">{imageName}</p>
                  <p className="mt-1 text-xs text-slate-500" dir="ltr">
                    {imageDimensions.width > 0
                      ? `${imageDimensions.width} × ${imageDimensions.height} px`
                      : 'جارٍ تحميل الصورة...'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetImage}
                  disabled={processing}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
                >
                  <X size={16} />
                  صورة جديدة
                </button>
              </div>

              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={undo}
                    disabled={!canUndo || processing}
                    title="تراجع"
                    className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-700 hover:bg-slate-100 disabled:opacity-30"
                  >
                    <Undo2 size={19} />
                  </button>
                  <button
                    type="button"
                    onClick={redo}
                    disabled={!canRedo || processing}
                    title="إعادة"
                    className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-700 hover:bg-slate-100 disabled:opacity-30"
                  >
                    <Redo2 size={19} />
                  </button>
                  <button
                    type="button"
                    onClick={clearMask}
                    disabled={processing || historyVersion === 0}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
                  >
                    <RotateCcw size={16} />
                    مسح التحديد
                  </button>
                </div>

                <div className="flex min-w-44 flex-1 items-center gap-3 sm:max-w-xs">
                  <Brush size={18} className="shrink-0 text-orange-600" />
                  <input
                    type="range"
                    min="8"
                    max="100"
                    step="2"
                    value={brushSize}
                    onChange={(event) => setBrushSize(Number(event.target.value))}
                    disabled={processing}
                    className="w-full accent-orange-600"
                    aria-label="حجم الفرشاة"
                  />
                  <span className="w-9 text-left text-xs tabular-nums text-slate-500">{brushSize}</span>
                </div>
              </div>

              <div className="mb-3 flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((current) => Math.min(3, Number((current + 0.25).toFixed(2))))}
                  disabled={processing || zoom >= 3}
                  title="تكبير الصورة"
                  aria-label="تكبير الصورة"
                  className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                >
                  <ZoomIn size={19} />
                </button>

                <button
                  type="button"
                  onClick={() => setZoom((current) => Math.max(1, Number((current - 0.25).toFixed(2))))}
                  disabled={processing || zoom <= 1}
                  title="تصغير الصورة"
                  aria-label="تصغير الصورة"
                  className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                >
                  <ZoomOut size={19} />
                </button>

                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  disabled={processing || zoom === 1}
                  title="إعادة ضبط التكبير"
                  className="min-w-16 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                >
                  {Math.round(zoom * 100)}%
                </button>

                <button
                  type="button"
                  onClick={() => setIsPanning((current) => !current)}
                  disabled={processing || showResult}
                  aria-pressed={isPanning}
                  title="تحريك الصورة المكبرة"
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-semibold ${
                    isPanning
                      ? 'border-orange-300 bg-orange-50 text-orange-700'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  } disabled:opacity-40`}
                >
                  <Hand size={17} />
                  تحريك الصورة
                </button>
              </div>

              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                <p className="font-semibold text-slate-700">
                  {showResult ? 'معاينة الصورة بعد إزالة العنصر' : 'ارسم فوق الأشياء التي تريد إزالتها'}
                </p>
                <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
                  {showResult ? 'النتيجة' : 'التحديد بالفرشاة'}
                </span>
              </div>

              <div className="relative mx-auto max-h-[70vh] w-full overflow-auto overscroll-contain rounded-2xl border border-slate-200 bg-[linear-gradient(45deg,#e2e8f0_25%,transparent_25%),linear-gradient(-45deg,#e2e8f0_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#e2e8f0_75%),linear-gradient(-45deg,transparent_75%,#e2e8f0_75%)] bg-[length:24px_24px] bg-[position:0_0,0_12px,12px_-12px,-12px_0px]">
                <div className="relative mx-auto max-h-[70vh] w-fit max-w-full" style={{ zoom }}>
                  <img
                    ref={imageRef}
                    src={imageUrl}
                    alt="الصورة الأصلية المراد تعديلها"
                    onLoad={onImageLoad}
                    className={`block max-h-[70vh] max-w-full object-contain ${showResult ? 'invisible' : ''}`}
                  />

                  {showResult && resultUrl && (
                    <img
                      src={resultUrl}
                      alt="الصورة بعد إزالة العنصر"
                      className="absolute inset-0 h-full w-full object-contain"
                    />
                  )}

                  <canvas
                    ref={maskCanvasRef}
                    onPointerDown={isPanning ? undefined : onPointerDown}
                    onPointerMove={isPanning ? undefined : onPointerMove}
                    onPointerUp={isPanning ? undefined : onPointerUp}
                    onPointerCancel={isPanning ? undefined : onPointerUp}
                    className={`absolute inset-0 h-full w-full ${showResult ? 'invisible pointer-events-none' : isPanning ? 'cursor-grab touch-pan-x touch-pan-y' : 'cursor-crosshair touch-none'}`}
                    aria-label="لوحة تحديد العناصر المراد إزالتها"
                  />
                </div>
              </div>

              {!showResult && (
                <p className="mt-3 text-center text-xs leading-6 text-slate-500">
                  لوّن العنصر بالكامل بالفرشاة. يمكنك تكبير حجم الفرشاة لتحديد المساحات الكبيرة،
                  وتصغيرها للتفاصيل الدقيقة.
                </p>
              )}

              {processing && (
                <div className="mt-5 rounded-2xl border border-orange-200 bg-orange-50 p-4">
                  <div className="flex items-center gap-3">
                    <LoaderCircle className="animate-spin text-orange-600" size={22} />
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-orange-900">جارٍ معالجة الصورة</p>
                      <p className="mt-1 text-sm text-orange-800">{progress}</p>
                    </div>
                  </div>
                </div>
              )}

              {progress && !processing && (
                <p className="mt-4 text-center text-sm font-semibold text-emerald-700">{progress}</p>
              )}

              {showResult && resultUrl ? (
                <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => downloadResult('png')}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-7 py-3.5 font-bold text-white shadow-sm transition hover:bg-orange-700"
                  >
                    <Download size={19} />
                    تنزيل PNG
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadResult('jpeg')}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white px-7 py-3.5 font-bold text-orange-700 transition hover:bg-orange-50"
                  >
                    <Download size={19} />
                    تنزيل JPG
                  </button>
                  <button
                    type="button"
                    onClick={continueEditing}
                    className="rounded-xl border border-slate-200 px-6 py-3.5 font-bold text-slate-700 hover:bg-slate-50"
                  >
                    متابعة التعديل
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={processImage}
                  disabled={processing || !imageDimensions.width}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-4 text-base font-extrabold text-white shadow-sm transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {processing ? (
                    <>
                      <LoaderCircle size={21} className="animate-spin" />
                      جارٍ المعالجة...
                    </>
                  ) : (
                    <>
                      <Eraser size={21} />
                      إزالة العنصر المحدد
                      <Sparkles size={18} />
                    </>
                  )}
                </button>
              )}

              {remaining !== null && (
                <p className="mt-3 text-center text-xs text-slate-500">
                  المحاولات المتبقية اليوم: {remaining} من 10
                </p>
              )}

              {modelLoaded && (
                <p className="mt-2 text-center text-xs text-emerald-700">
                  النموذج جاهز — لن تحتاج إلى تحميله مرة أخرى في هذه الجلسة.
                </p>
              )}
            </div>
          )}
        </section>

        {error && (
          <div role="alert" className="mt-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <AlertCircle className="mt-0.5 shrink-0" size={19} />
            <p>{error}</p>
          </div>
        )}

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <ShieldCheck className="mb-3 text-emerald-600" size={25} />
            <h2 className="font-bold">خصوصية صورك أولاً</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              تتم معالجة الصورة داخل متصفحك، ولا نرسل محتواها إلى خوادمنا.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Sparkles className="mb-3 text-orange-600" size={25} />
            <h2 className="font-bold">إزالة ذكية للعناصر</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              يعيد نموذج الذكاء الاصطناعي بناء المنطقة المحددة اعتماداً على محيطها.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Download className="mb-3 text-blue-600" size={25} />
            <h2 className="font-bold">تنزيل بجودة الصورة</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              نزّل النتيجة بصيغة PNG دون فقدان، أو JPG بجودة 95%، مع الحفاظ على أبعاد الصورة الأصلية.
            </p>
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="mb-5 text-2xl font-extrabold">كيفية إزالة الأشياء من الصور؟</h2>
          <ol className="space-y-4 text-sm leading-7 text-slate-600">
            <li><strong className="text-slate-900">1. ارفع الصورة:</strong> اختر صورة JPG أو PNG أو WEBP من جهازك.</li>
            <li><strong className="text-slate-900">2. حدد العنصر:</strong> استخدم الفرشاة للرسم فوق الشيء الذي تريد حذفه.</li>
            <li><strong className="text-slate-900">3. ابدأ المعالجة:</strong> اضغط على إزالة العنصر وانتظر اكتمال الذكاء الاصطناعي.</li>
            <li><strong className="text-slate-900">4. نزّل النتيجة:</strong> احفظ الصورة بعد إزالة العنصر غير المرغوب فيه.</li>
          </ol>
        </section>

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="mb-5 text-2xl font-extrabold">الأسئلة الشائعة</h2>
          <div className="space-y-5">
            <div>
              <h3 className="font-bold">هل الأداة مجانية؟</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">نعم، يمكنك استخدامها مجاناً دون اشتراك أو دفع، مع 10 عمليات معالجة ناجحة يومياً.</p>
            </div>
            <div>
              <h3 className="font-bold">هل يتم رفع صوري إلى الإنترنت؟</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">لا، تتم معالجة الصور محلياً داخل المتصفح. يتواصل المتصفح مع خادمنا لإدارة عدد المحاولات فقط، دون إرسال الصورة.</p>
            </div>
            <div>
              <h3 className="font-bold">هل تُخصم المحاولة عند فشل المعالجة؟</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">لا، تُلغى عملية الحجز عند فشل المعالجة، ولا تُحسب ضمن المحاولات الناجحة.</p>
            </div>
            <div>
              <h3 className="font-bold">هل يمكن إزالة الأشخاص والأشياء من الصور؟</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">نعم، يمكنك تحديد الأشخاص أو الأشياء أو النصوص غير المرغوبة، ثم معالجة المنطقة المحددة.</p>
            </div>
          </div>
        </section>

        <div className="mt-8 text-center">
          <Link
            href="/tools/images"
            className="inline-flex items-center gap-2 text-sm font-bold text-orange-700 hover:text-orange-800"
          >
            <ArrowRight size={17} />
            استكشف أدوات تعديل الصور الأخرى
          </Link>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={onFileChange}
          className="hidden"
        />
      </div>
    </main>
  );
}





