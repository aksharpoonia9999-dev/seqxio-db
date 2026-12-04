"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PlusIcon, RemoveBadgeIcon } from "../common/Icons";

const initialPhotos = Array.from({ length: 12 }, (_, i) => ({
  id: `default-${i + 1}`,
  src: `/assets/images/webp/g-${i + 1}.webp`,
  isBlob: false,
}));

const RecentPhotos = () => {
  const [photos, setPhotos] = useState(initialPhotos);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);
  const photosRef = useRef(photos);
  const shouldScroll = useRef(false);

  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  useEffect(
    () => () => {
      photosRef.current.forEach((p) => {
        if (p.isBlob) URL.revokeObjectURL(p.src);
      });
    },
    [],
  );

  useEffect(() => {
    if (shouldScroll.current && scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
      shouldScroll.current = false;
    }
  }, [photos]);

  const openPicker = () => inputRef.current?.click();

  const handleFiles = (e) => {
    const files = Array.from(e.target.files ?? []).filter((f) =>
      f.type.startsWith("image/"),
    );
    if (!files.length) return;

    const added = files.map((file) => ({
      id: `upload-${crypto.randomUUID()}`,
      src: URL.createObjectURL(file),
      name: file.name,
      isBlob: true,
    }));

    shouldScroll.current = true;
    setPhotos((prev) => [...prev, ...added]);
    e.target.value = "";
  };

  const removePhoto = (id) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target?.isBlob) URL.revokeObjectURL(target.src);
      return prev.filter((p) => p.id !== id);
    });
  };

  return (
    <div className="card bg-white p-3.75!">
      <div className="flex items-center justify-between">
        <h2 className="text-[18px] font-medium leading-100 sm:text-[19px]">
          Recent Photos
        </h2>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={handleFiles}
        />
        <button
          type="button"
          onClick={openPicker}
          className="group relative isolate flex h-9.5 cursor-pointer items-center gap-1.5 overflow-hidden rounded-full border border-dark-green px-4 text-[14px] font-medium text-dark-green transition-shadow duration-500 hover:shadow-[0_0_16px_rgba(21,82,52,0.3)] focus-ring"
        >
          <span className="absolute inset-0 -z-10 scale-0 rounded-full bg-dark-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-150" />

          <span className="absolute inset-0 z-0 translate-x-[-150%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-[150%]" />

          <span className="relative z-10 flex items-center gap-1.5 transition-colors duration-300 group-hover:text-white">
            <PlusIcon className="h-3.5 w-3.5" />
            Upload
          </span>
        </button>
      </div>

      {photos.length === 0 ? (
        <p className="mt-4 rounded-10 bg-custom-gray py-10 text-center text-[14px] text-dark-gray">
          No photos yet. Click Upload to add some.
        </p>
      ) : (
        <div className="@container mt-4">
          <ul
            ref={scrollRef}
            className="no-scrollbar grid max-h-[calc(71.54cqw-1px)] grid-cols-4 content-start gap-2 overflow-y-auto"
          >
            {photos.map((photo, i) => (
              <li
                key={photo.id}
                className="group relative aspect-65/62 overflow-hidden rounded-5"
              >
                <Image
                  src={photo.src}
                  alt={photo.name ?? `Collection site photo ${i + 1}`}
                  fill
                  sizes="(min-width: 1280px) 70px, 22vw"
                  className="object-cover"
                  unoptimized={photo.isBlob}
                />

                <button
                  type="button"
                  onClick={() => removePhoto(photo.id)}
                  aria-label="Remove photo"
                  className="focus-ring absolute right-1 top-1 cursor-pointer text-status-red opacity-0 transition hover:scale-110 focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
                >
                  <RemoveBadgeIcon className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default RecentPhotos;
