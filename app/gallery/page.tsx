"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface CloudinaryImage {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  format: string;
  created_at: string;
  tags?: string[];
}

// Cloudinary image URL transformation parameter injector for web performance
const getOptimizedUrl = (url: string, width = 800) => {
  if (!url || !url.includes("/upload/")) return url;
  return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`);
};

export default function GalleryPage() {
  const [images, setImages] = useState<CloudinaryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    async function fetchImages() {
      try {
        const response = await fetch("/api/gallery");
        if (response.ok) {
          const data = await response.json();
          const fetchedImages: CloudinaryImage[] = data.images || [];
          
          // Explicitly sort images based on date: latest on the top
          const sortedImages = fetchedImages.sort((a, b) => {
            return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
          });
          
          setImages(sortedImages);
        }
      } catch (error) {
        console.error("Error fetching images:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchImages();
  }, []);

  // Get unique tags from all images
  const allTags = Array.from(new Set(images.flatMap((img) => img.tags || [])));

  const filteredImages =
    filter === "all"
      ? images
      : images.filter((img) => img.tags?.includes(filter));

  return (
    <main className="w-full min-h-screen bg-white dark:bg-black text-black dark:text-white font-sans transition-colors duration-300 py-16 selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4">
            My <span className="text-outline">Gallery</span>
          </h1>
          <p className="text-zinc-650 dark:text-zinc-400 text-lg max-w-[540px] mx-auto leading-relaxed">
            A visual collage of my daily hacker setups, electronic hardware gear, and cool developer moments.
          </p>
        </div>

        {/* Filter Tags */}
        {allTags.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 text-sm font-bold border-2 border-black dark:border-white transition-all rounded-sm cursor-pointer ${
                filter === "all"
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "bg-white text-black dark:bg-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900"
              }`}
            >
              All ({images.length})
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setFilter(tag)}
                className={`px-4 py-2 text-sm font-bold border-2 border-black dark:border-white transition-all rounded-sm cursor-pointer ${
                  filter === tag
                    ? "bg-black text-white dark:bg-white dark:text-black"
                    : "bg-white text-black dark:bg-black dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900"
                }`}
              >
                {tag} ({images.filter((img) => img.tags?.includes(tag)).length})
              </button>
            ))}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-24">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black dark:border-white"></div>
          </div>
        )}

        {/* Empty State */}
        {!loading && images.length === 0 && (
          <div className="text-center py-24 border-2 border-dashed border-zinc-300 dark:border-zinc-800 rounded-sm">
            <p className="text-2xl font-bold mb-2">No moments captured yet</p>
            <p className="text-zinc-500 dark:text-zinc-400">
              Your Cloudinary gallery folder is currently empty.
            </p>
          </div>
        )}

        {/* Dense Minimalist Grid Collage - 3 to 6 columns, light border, natural sizing */}
        {!loading && filteredImages.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 max-w-7xl mx-auto grid-flow-row-dense">
            {filteredImages.map((image, idx) => {
              // Dynamically make landscape images wider
              const isLandscape = image.width > image.height;
              return (
                <div
                  key={image.public_id}
                  onClick={() => setLightboxImage(image.secure_url)}
                  className={`border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black p-0 overflow-hidden relative group cursor-pointer transition-transform duration-300 hover:scale-[1.01] self-start ${
                    isLandscape ? "sm:col-span-2" : "sm:col-span-1"
                  }`}
                >
                  <img
                    src={getOptimizedUrl(image.secure_url, isLandscape ? 800 : 500)}
                    alt={`Gallery moment ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-auto object-cover block"
                  />
                  
                  {/* Overlay details on hover */}
                  <div className="absolute inset-x-2 bottom-2 bg-black/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-3 text-white rounded-sm">
                    <span className="text-[9px] uppercase tracking-wider text-zinc-400 font-bold mb-0.5 block">
                      Captured {new Date(image.created_at).toLocaleDateString("en-US", { year: 'numeric', month: 'short' })}
                    </span>
                    {image.tags && image.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {image.tags.map((t) => (
                          <span key={t} className="text-[8px] px-1.5 py-0.5 border border-white/20 bg-white/10 rounded-sm font-bold uppercase">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Lightbox / Modal view */}
        {lightboxImage && (
          <div
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 cursor-zoom-out animate-fade-in"
          >
            <div className="relative max-w-5xl max-h-[90vh] w-full h-full flex items-center justify-center">
              <Image
                src={getOptimizedUrl(lightboxImage, 1600)}
                alt="Enlarged gallery view"
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
