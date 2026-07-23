"use client";

import { motion } from "framer-motion";
import { useMemo, useState, type ChangeEvent, type DragEvent } from "react";

import { useI18n } from "@/components/i18n/LocaleProvider";

type UploadAreaProps = {
  id?: string;
  label?: string;
};

export function UploadArea({ id = "project-photo-upload", label }: UploadAreaProps) {
  const { t, dictionary } = useI18n();
  const resolvedLabel = label ?? dictionary.uploadWidgets.photoUploadLabel;
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string>("");

  const message = useMemo(() => {
    if (fileName) {
      return fileName;
    }

    return t("newProject.upload.dropPhotos");
  }, [fileName, t]);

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
    <label className="flex w-full flex-col gap-3" htmlFor={id}>
      <span className="text-sm font-medium text-slate-300">{resolvedLabel}</span>
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.25 }}
        className={`relative overflow-hidden rounded-[1.8rem] border-2 border-dashed p-7 text-center transition duration-300 ${
          isDragging
            ? "border-cyan-300/55 bg-cyan-300/[0.06]"
            : "border-white/20 bg-gradient-to-b from-slate-900/70 to-slate-900/40"
        }`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        <input
          id={id}
          type="file"
          className="absolute inset-0 cursor-pointer opacity-0"
          accept="image/*"
          onChange={onChange}
        />

        <div className="mx-auto mb-4 flex w-fit items-center justify-center rounded-2xl border border-white/20 bg-slate-900/85 px-5 py-4 shadow-[0_12px_26px_-16px_rgba(0,0,0,0.75)]">
          <motion.svg
            initial={{ y: 0 }}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            width="46"
            height="46"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-cyan-200"
          >
            <path d="M12 16V7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M8.5 10.5L12 7L15.5 10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6 17.5C4.34315 17.5 3 16.1569 3 14.5C3 13.0664 4.00571 11.8677 5.35023 11.5717C5.79413 8.97847 8.05109 7 10.75 7C13.122 7 15.1514 8.52989 15.8672 10.6504C17.6898 10.7279 19.1469 12.2287 19.1469 14.0703C19.1469 15.9609 17.6149 17.4929 15.7243 17.4929H15.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </motion.svg>
        </div>

        <p className="text-base font-semibold text-slate-100">{message}</p>
        {!fileName && (
          <>
            <p className="my-2 text-sm text-slate-400">{t("newProject.upload.or")}</p>
            <p className="text-sm font-semibold text-slate-100 underline decoration-slate-500 underline-offset-4">
              {t("newProject.upload.browse")}
            </p>
          </>
        )}
      </motion.div>
    </label>
  );
}
