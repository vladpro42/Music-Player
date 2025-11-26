import {useState, useCallback} from 'react';

export const useImagePreview = () => {
    const [previewUrl, setPreviewUrl] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);

    const handleFileSelect = useCallback((event) => {
        const file = event.target.files[0];
        if (file && file.type.startsWith('image/')) {
            setSelectedFile(file);
            const objectUrl = URL.createObjectURL(file);
            setPreviewUrl(objectUrl);
            return file;
        }
        return null;
    }, []);

    const clearPreview = useCallback(() => {
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }
        setPreviewUrl(null);
        setSelectedFile(null);
    }, [previewUrl]);

    return {
        previewUrl,
        selectedFile,
        handleFileSelect,
        clearPreview,
        hasImage: !!previewUrl
    };
};
