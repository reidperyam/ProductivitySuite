import { useState, useRef, useCallback, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Upload, ImageIcon, X } from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { CARD_SIZES } from '@/hooks/use-draggable-layout';

interface StoredImage {
  id: string;
  dataUrl: string;
  name: string;
  size: number;
  uploadedAt: Date;
}

export function ImageHolder() {
  const [images, setImages] = useLocalStorage<StoredImage[]>('stored-images', []);
  const [isDragOver, setIsDragOver] = useState(false);
  const [layout, setLayout] = useLocalStorage('dashboard-layout', []);
  const [selectedImage, setSelectedImage] = useState<StoredImage | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Resize card based on image count
  useEffect(() => {
    setLayout((currentLayout: any[]) => 
      currentLayout.map(item => 
        item.id === 'images' 
          ? { ...item, size: images.length === 0 ? CARD_SIZES.small : CARD_SIZES.medium }
          : item
      )
    );
  }, [images.length, setLayout]);

  const handleFileUpload = useCallback(async (files: FileList) => {
    const imageFiles = Array.from(files).filter(file => file.type.startsWith('image/'));

    const readFile = (file: File, index: number): Promise<StoredImage> => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const dataUrl = e.target?.result as string;
          const newImage: StoredImage = {
            id: (Date.now() + index).toString() + Math.random().toString(36).substr(2, 9),
            dataUrl,
            name: file.name,
            size: file.size,
            uploadedAt: new Date(),
          };
          resolve(newImage);
        };
        reader.readAsDataURL(file);
      });
    };

    // Process all files and wait for all to complete
    const processedImages = await Promise.all(
      imageFiles.map((file, index) => readFile(file, index))
    );

    // Update state once with all processed images
    setImages(prev => [...processedImages, ...prev]);
  }, [setImages]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files);
    }
  }, [handleFileUpload]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    const items = e.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) {
          // Handle single file from clipboard
          const reader = new FileReader();
          reader.onload = (event) => {
            const dataUrl = event.target?.result as string;
            const newImage: StoredImage = {
              id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
              dataUrl,
              name: `pasted-image-${Date.now()}.png`,
              size: file.size,
              uploadedAt: new Date(),
            };
            setImages(prev => [newImage, ...prev]);
          };
          reader.readAsDataURL(file);
        }
      }
    }
  }, [setImages]);

  const removeImage = useCallback((id: string) => {
    setImages(prev => prev.filter(img => img.id !== id));
  }, [setImages]);

  const clearAllImages = useCallback(() => {
    setImages([]);
  }, [setImages]);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Card className="h-full flex flex-col">
      <CardContent className="flex-1 flex flex-col p-4">
        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-4 mb-4 transition-all duration-200 ${
            isDragOver
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
              : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onPaste={handlePaste}
          tabIndex={0}
          role="button"
          aria-label="Image upload area"
        >
          <div className="text-center">
            <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400 dark:text-gray-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Drop images here, paste from clipboard, or click to browse
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="text-xs"
            >
              Browse Files
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
            />
          </div>
        </div>

        {/* Images Display */}
        <div className="flex-1 flex flex-col">
          {images.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-2 text-gray-500 dark:text-gray-400">
              <ImageIcon className="h-4 w-4 mb-1 opacity-50" />
              <p className="text-xs text-center">No images yet</p>
              <p className="text-xs text-center opacity-75">Upload or paste to get started</p>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {images.length} image{images.length !== 1 ? 's' : ''}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAllImages}
                  className="text-xs text-red-500 hover:text-red-600"
                >
                  Clear All
                </Button>
              </div>
              
              <div className="flex-1 flex items-center justify-center px-4">
                <Carousel className="w-full max-w-[200px]">
                  <CarouselContent>
                    {images.map((image) => (
                      <CarouselItem key={image.id}>
                        <div className="relative group">
                          <div 
                            className="aspect-square rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 cursor-pointer hover:opacity-80 transition-opacity w-full h-32"
                            onClick={() => setSelectedImage(image)}
                          >
                            <img
                              src={image.dataUrl}
                              alt={image.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeImage(image.id)}
                            className="absolute -top-1 -right-1 h-5 w-5 p-0 rounded-full bg-red-500 hover:bg-red-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="h-2.5 w-2.5" />
                          </Button>
                          <div className="mt-1 text-center">
                            <p className="text-xs text-gray-600 dark:text-gray-400 truncate max-w-full">
                              {image.name}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-500">
                              {formatFileSize(image.size)}
                            </p>
                          </div>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="left-0" />
                  <CarouselNext className="right-0" />
                </Carousel>
              </div>
            </>
          )}
        </div>

        {/* Image Modal */}
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] p-0">
            <DialogHeader className="p-6 pb-2">
              <DialogTitle className="text-lg font-semibold">
                {selectedImage?.name}
              </DialogTitle>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {selectedImage && formatFileSize(selectedImage.size)} • {selectedImage && new Date(selectedImage.uploadedAt).toLocaleDateString()}
              </p>
            </DialogHeader>
            <div className="px-6 pb-6">
              <div className="relative max-h-[70vh] overflow-auto rounded-lg bg-gray-50 dark:bg-gray-900">
                {selectedImage && (
                  <img
                    src={selectedImage.dataUrl}
                    alt={selectedImage.name}
                    className="w-full h-auto object-contain"
                  />
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}