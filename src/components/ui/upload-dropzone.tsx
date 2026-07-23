"use client";

import { useMemo, useState, type ChangeEvent, type DragEvent } from "react";

import { useI18n } from "@/components/i18n/LocaleProvider";

type UploadDropzoneProps = {
  label: string;
};

export function UploadDropzone({ label }: UploadDropzoneProps) {
  const { dictionary } = useI18n();
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string>("");

  const hint = useMemo(() => {
    if (fileName) {
      return `${dictionary.uploadWidgets.selectedFilePrefix} ${fileName}`;
    }

    return dictionary.uploadWidgets.dropHint;
  }, [dictionary.uploadWidgets.dropHint, dictionary.uploadWidgets.selectedFilePrefix, fileName]);

  const onDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    if (event.dataTransfer.files?.[0]) {
      setFileName(event.dataTransfer.files[0].name);
    }
  };

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files?.[0]) {
      setFileName(event.target.files[0].name);
    }
  };

  return (
    <label className="flex w-full flex-col gap-2 text-sm font-medium text-ink/80" htmlFor="project-photo-upload">
      <span>{label}</span>
      <div
        className={`group relative flex h-44 cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed px-6 text-center transition duration-300 ${
          isDragging
            ? "border-black/50 bg-black/[0.02]"
            : "border-black/15 bg-gradient-to-b from-white to-stone-50"
        }`}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
      >
        <input
          id="project-photo-upload"
          type="file"
          className="absolute inset-0 cursor-pointer opacity-0"
          accept="image/*"
          onChange={onChange}
        />
        <div className="space-y-1">
          <p className="text-sm font-medium text-ink">{hint}</p>
          <p className="text-xs text-ink/45">{dictionary.uploadWidgets.formatsHint}</p>
        </div>
      </div>
    </label>
  );
}
