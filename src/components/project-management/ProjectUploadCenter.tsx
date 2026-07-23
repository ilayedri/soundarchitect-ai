"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState, type DragEvent } from "react";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

type UploadedImage = {
  id: string;
  file: File;
  previewUrl: string;
};

type UploadedFile = {
  id: string;
  file: File;
  status: "ready";
};

type TextCopy = {
  title: string;
  subtitle: string;
  dropHint: string;
  sections: {
    photos: string;
    documents: string;
    drawings: string;
  };
  supports: {
    photos: string;
    documents: string;
    drawings: string;
  };
  empty: string;
  remove: string;
  statusReady: string;
  summary: {
    title: string;
    images: string;
    documents: string;
    drawings: string;
    total: string;
  };
  readiness: {
    title: string;
    photos: string;
    documents: string;
    drawings: string;
    projectInfo: string;
    overall: string;
  };
  cta: {
    label: string;
    helper: string;
  };
};

const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];
const DOCUMENT_EXTENSIONS = ["pdf", "docx"];
const DRAWING_EXTENSIONS = ["pdf", "dwg", "dxf"];

const idFromFile = (file: File) => `${file.name}-${file.size}-${file.lastModified}`;

function getExtension(name: string) {
  const parts = name.toLowerCase().split(".");
  return parts[parts.length - 1] ?? "";
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}

export function ProjectUploadCenter() {
  const { direction, dictionary } = useI18n();
  const copy = dictionary.projectUploadCenter as TextCopy;

  const [isDraggingPage, setIsDraggingPage] = useState(false);
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [documents, setDocuments] = useState<UploadedFile[]>([]);
  const [drawings, setDrawings] = useState<UploadedFile[]>([]);

  const summary = useMemo(() => {
    const imagesCount = images.length;
    const documentsCount = documents.length;
    const drawingsCount = drawings.length;
    const total = imagesCount + documentsCount + drawingsCount;

    return {
      imagesCount,
      documentsCount,
      drawingsCount,
      total,
    };
  }, [images.length, documents.length, drawings.length]);

  const readinessChecks = useMemo(() => {
    const photosReady = images.length > 0;
    const documentsReady = documents.length > 0;
    const drawingsReady = drawings.length > 0;
    const projectInfoReady = true;

    const readinessScore =
      (photosReady ? 25 : 0) +
      (documentsReady ? 20 : 0) +
      (drawingsReady ? 20 : 0) +
      (projectInfoReady ? 13 : 0);

    return {
      photosReady,
      documentsReady,
      drawingsReady,
      projectInfoReady,
      readinessScore,
    };
  }, [images.length, documents.length, drawings.length]);

  const addFiles = (files: FileList | null) => {
    const list = Array.from(files ?? []);
    if (list.length === 0) {
      return;
    }

    const nextImages: UploadedImage[] = [];
    const nextDocuments: UploadedFile[] = [];
    const nextDrawings: UploadedFile[] = [];

    list.forEach((file) => {
      const ext = getExtension(file.name);
      const id = idFromFile(file);

      if (IMAGE_EXTENSIONS.includes(ext)) {
        nextImages.push({
          id,
          file,
          previewUrl: URL.createObjectURL(file),
        });
        return;
      }

      if (DOCUMENT_EXTENSIONS.includes(ext)) {
        nextDocuments.push({ id, file, status: "ready" });
      }

      if (DRAWING_EXTENSIONS.includes(ext)) {
        nextDrawings.push({ id, file, status: "ready" });
      }
    });

    setImages((prev) => {
      const existing = new Set(prev.map((item) => item.id));
      const merged = [...prev];
      nextImages.forEach((item) => {
        if (!existing.has(item.id)) {
          merged.push(item);
        }
      });
      return merged;
    });

    setDocuments((prev) => {
      const existing = new Set(prev.map((item) => item.id));
      const merged = [...prev];
      nextDocuments.forEach((item) => {
        if (!existing.has(item.id)) {
          merged.push(item);
        }
      });
      return merged;
    });

    setDrawings((prev) => {
      const existing = new Set(prev.map((item) => item.id));
      const merged = [...prev];
      nextDrawings.forEach((item) => {
        if (!existing.has(item.id)) {
          merged.push(item);
        }
      });
      return merged;
    });
  };

  const onPageDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDraggingPage(false);
    addFiles(event.dataTransfer.files);
  };

  const onInputFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    addFiles(event.target.files);
  };

  const removeImage = (id: string) => {
    setImages((prev) => {
      const match = prev.find((item) => item.id === id);
      if (match) {
        URL.revokeObjectURL(match.previewUrl);
      }
      return prev.filter((item) => item.id !== id);
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      dir={direction}
      onDragOver={(event) => {
        event.preventDefault();
        setIsDraggingPage(true);
      }}
      onDragLeave={() => setIsDraggingPage(false)}
      onDrop={onPageDrop}
      className="relative"
    >
      <AnimatePresence>
        {isDraggingPage ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-30 rounded-3xl border-2 border-dashed border-cyan-300/70 bg-cyan-300/10"
          >
            <div className="grid h-full place-items-center">
              <p className="rounded-xl border border-cyan-200/40 bg-slate-950/60 px-4 py-2 text-sm font-semibold text-cyan-100">
                {copy.dropHint}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="mb-5 rounded-2xl border border-white/15 bg-slate-950/60 px-5 py-4 shadow-[0_18px_45px_-34px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">{copy.title}</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-300 sm:text-base">{copy.subtitle}</p>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-5">
          <Card className="p-5 sm:p-6">
            <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-slate-100">{copy.sections.photos}</h3>
                <p className="text-xs text-slate-400">{copy.supports.photos}</p>
              </div>
              <label className="cursor-pointer rounded-xl border border-white/20 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/35 hover:text-white">
                +
                <input
                  type="file"
                  className="hidden"
                  multiple
                  accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                  onChange={onInputFiles}
                />
              </label>
            </header>

            {images.length === 0 ? (
              <p className="rounded-xl border border-white/15 bg-slate-900/55 px-4 py-4 text-sm text-slate-400">{copy.empty}</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {images.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="overflow-hidden rounded-xl border border-white/20 bg-slate-900/65"
                  >
                    <img src={item.previewUrl} alt={item.file.name} className="h-32 w-full object-cover" />
                    <div className="space-y-2 p-3">
                      <p className="truncate text-sm font-semibold text-slate-100">{item.file.name}</p>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                        <span>{formatSize(item.file.size)}</span>
                        <button
                          type="button"
                          onClick={() => removeImage(item.id)}
                          className="rounded-lg border border-rose-300/35 bg-rose-400/10 px-2 py-1 font-semibold text-rose-200 transition hover:bg-rose-400/20"
                        >
                          {copy.remove}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </Card>

          <Card className="p-5 sm:p-6">
            <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-slate-100">{copy.sections.documents}</h3>
                <p className="text-xs text-slate-400">{copy.supports.documents}</p>
              </div>
              <label className="cursor-pointer rounded-xl border border-white/20 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/35 hover:text-white">
                +
                <input
                  type="file"
                  className="hidden"
                  multiple
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={onInputFiles}
                />
              </label>
            </header>

            {documents.length === 0 ? (
              <p className="rounded-xl border border-white/15 bg-slate-900/55 px-4 py-4 text-sm text-slate-400">{copy.empty}</p>
            ) : (
              <div className="space-y-2">
                {documents.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-slate-900/60 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-100">{item.file.name}</p>
                      <p className="text-xs text-slate-400">{formatSize(item.file.size)}</p>
                    </div>
                    <span className="rounded-full border border-emerald-300/30 bg-emerald-400/12 px-2.5 py-1 text-[10px] font-semibold text-emerald-100">
                      {copy.statusReady}
                    </span>
                  </motion.div>
                ))}
              </div>
            )}
          </Card>

          <Card className="p-5 sm:p-6">
            <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-slate-100">{copy.sections.drawings}</h3>
                <p className="text-xs text-slate-400">{copy.supports.drawings}</p>
              </div>
              <label className="cursor-pointer rounded-xl border border-white/20 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/35 hover:text-white">
                +
                <input
                  type="file"
                  className="hidden"
                  multiple
                  accept=".pdf,.dwg,.dxf,application/pdf"
                  onChange={onInputFiles}
                />
              </label>
            </header>

            {drawings.length === 0 ? (
              <p className="rounded-xl border border-white/15 bg-slate-900/55 px-4 py-4 text-sm text-slate-400">{copy.empty}</p>
            ) : (
              <div className="space-y-2">
                {drawings.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-slate-900/60 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-100">{item.file.name}</p>
                      <p className="text-xs text-slate-400">{formatSize(item.file.size)}</p>
                    </div>
                    <span className="rounded-full border border-emerald-300/30 bg-emerald-400/12 px-2.5 py-1 text-[10px] font-semibold text-emerald-100">
                      {copy.statusReady}
                    </span>
                  </motion.div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <div className="space-y-5">
          <Card className="p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-slate-100">{copy.summary.title}</h3>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/45 px-3 py-2">
                <span className="text-slate-300">{copy.summary.images}</span>
                <span className="font-semibold text-slate-100">{summary.imagesCount}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/45 px-3 py-2">
                <span className="text-slate-300">{copy.summary.documents}</span>
                <span className="font-semibold text-slate-100">{summary.documentsCount}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/45 px-3 py-2">
                <span className="text-slate-300">{copy.summary.drawings}</span>
                <span className="font-semibold text-slate-100">{summary.drawingsCount}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-cyan-300/20 bg-cyan-400/10 px-3 py-2">
                <span className="font-semibold text-cyan-100">{copy.summary.total}</span>
                <span className="font-semibold text-cyan-100">{summary.total}</span>
              </div>
            </div>
          </Card>

          <Card className="p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-slate-100">{copy.readiness.title}</h3>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">{copy.readiness.photos}</span>
                <span className="font-semibold text-emerald-200">
                  {readinessChecks.photosReady ? "✔" : "-"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">{copy.readiness.documents}</span>
                <span className="font-semibold text-emerald-200">
                  {readinessChecks.documentsReady ? "✔" : "-"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">{copy.readiness.drawings}</span>
                <span className="font-semibold text-emerald-200">
                  {readinessChecks.drawingsReady ? "✔" : "-"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">{copy.readiness.projectInfo}</span>
                <span className="font-semibold text-emerald-200">
                  {readinessChecks.projectInfoReady ? "✔" : "-"}
                </span>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-cyan-300/25 bg-cyan-400/8 p-3">
              <p className="text-xs uppercase tracking-[0.12em] text-cyan-200/80">{copy.readiness.overall}</p>
              <div className="mt-1 flex items-end justify-between">
                <p className="text-2xl font-semibold text-cyan-100">{readinessChecks.readinessScore}%</p>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800/70">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-blue-300"
                  animate={{ width: `${readinessChecks.readinessScore}%` }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />
              </div>
            </div>
          </Card>

          <Card className="p-5 sm:p-6">
            <Button disabled className="h-14 rounded-xl text-base font-semibold">
              {copy.cta.label}
            </Button>
            <p className="mt-2 text-center text-xs text-slate-400">{copy.cta.helper}</p>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
