import { useEffect, useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { supabase } from '../../lib/supabase'
import { uploadToCloudinary } from '../../lib/cloudinary'
import { Plus, Trash2, Upload, Loader, Image as ImageIcon, X, GripVertical } from 'lucide-react'
import { toast } from 'react-toastify'
import Card from '../../components/common/Card'

const CATEGORIES = ['Programs', 'Empowerment', 'Youth', 'Education', 'Community', 'Team']

const GalleryManager = () => {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [deleteModal, setDeleteModal] = useState(null)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadForm, setUploadForm] = useState({ caption: '', category: 'Programs' })
  const [selectedFiles, setSelectedFiles] = useState([])
  const [previews, setPreviews] = useState([])

  useEffect(() => {
    fetchImages()
  }, [])

  const fetchImages = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('gallery_images')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setImages(data || [])
    } catch (error) {
      console.error('Error fetching gallery images:', error)
      toast.error('Failed to load gallery images')
    } finally {
      setLoading(false)
    }
  }

  const onDrop = useCallback((acceptedFiles) => {
    setSelectedFiles(acceptedFiles)
    const newPreviews = acceptedFiles.map((file) => URL.createObjectURL(file))
    setPreviews(newPreviews)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] },
    maxSize: 10000000,
    multiple: true,
  })

  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      toast.error('Please select at least one image')
      return
    }

    setUploading(true)
    try {
      for (const file of selectedFiles) {
        const cloudinaryResult = await uploadToCloudinary(file)

        const { error } = await supabase.from('gallery_images').insert({
          url: cloudinaryResult.url,
          public_id: cloudinaryResult.publicId,
          caption: uploadForm.caption || file.name.replace(/\.[^/.]+$/, ''),
          category: uploadForm.category,
          width: cloudinaryResult.width,
          height: cloudinaryResult.height,
        })

        if (error) throw error
      }

      toast.success(`${selectedFiles.length} image(s) uploaded successfully`)
      resetUploadForm()
      fetchImages()
    } catch (error) {
      console.error('Upload error:', error)
      toast.error('Failed to upload images. Check your Cloudinary configuration.')
    } finally {
      setUploading(false)
    }
  }

  const resetUploadForm = () => {
    setShowUploadModal(false)
    setSelectedFiles([])
    setPreviews([])
    setUploadForm({ caption: '', category: 'Programs' })
  }

  const handleDelete = async (id) => {
    try {
      const { error } = await supabase.from('gallery_images').delete().eq('id', id)
      if (error) throw error
      toast.success('Image deleted successfully')
      setImages(images.filter((img) => img.id !== id))
      setDeleteModal(null)
    } catch (error) {
      toast.error('Failed to delete image')
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-heading font-bold mb-2" style={{ color: '#13362e' }}>
            Gallery
          </h1>
          <p className="text-gray-600">Manage your gallery images</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="mt-4 sm:mt-0 px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-lg inline-flex items-center"
          style={{ backgroundColor: '#b79458' }}
        >
          <Plus size={20} className="mr-2" />
          Upload Images
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader className="animate-spin" size={32} style={{ color: '#47a5af' }} />
        </div>
      ) : images.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image) => (
            <Card key={image.id} className="p-0 overflow-hidden group relative" hover={false}>
              <div className="relative">
                <img
                  src={image.url}
                  alt={image.caption}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={() => setDeleteModal(image.id)}
                    className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="p-3">
                <p className="text-sm font-medium text-gray-800 truncate">{image.caption}</p>
                <div className="flex items-center justify-between mt-1">
                  <span
                    className="px-2 py-0.5 rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: '#47a5af' }}
                  >
                    {image.category}
                  </span>
                  <span className="text-xs text-gray-400">{formatDate(image.created_at)}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <div className="text-center py-12">
            <ImageIcon size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-600 mb-4">No gallery images yet</p>
            <button
              onClick={() => setShowUploadModal(true)}
              className="inline-flex items-center px-4 py-2 rounded-lg font-semibold text-white"
              style={{ backgroundColor: '#b79458' }}
            >
              <Plus size={18} className="mr-2" />
              Upload Your First Image
            </button>
          </div>
        </Card>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-heading font-bold" style={{ color: '#13362e' }}>
                Upload Images
              </h3>
              <button onClick={resetUploadForm} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>

            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors mb-4 ${
                isDragActive ? 'border-teal bg-teal bg-opacity-10' : 'border-gray-300 hover:border-teal'
              }`}
            >
              <input {...getInputProps()} />
              <Upload size={48} className="mx-auto mb-2 text-gray-400" />
              <p className="text-gray-600 mb-1">
                {isDragActive ? 'Drop images here' : 'Drag & drop images here, or click to select'}
              </p>
              <p className="text-sm text-gray-500">JPG, PNG, WebP (Max 10MB each)</p>
            </div>

            {previews.length > 0 && (
              <div className="grid grid-cols-3 gap-2 mb-4">
                {previews.map((preview, idx) => (
                  <div key={idx} className="relative">
                    <img src={preview} alt="" className="w-full h-24 object-cover rounded-lg" />
                    <span className="absolute bottom-1 left-1 text-xs text-white bg-black/50 px-1 rounded">
                      {selectedFiles[idx]?.name?.slice(0, 15)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
                  Caption
                </label>
                <input
                  type="text"
                  value={uploadForm.caption}
                  onChange={(e) => setUploadForm({ ...uploadForm, caption: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal"
                  placeholder="Image caption (optional)"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
                  Category
                </label>
                <select
                  value={uploadForm.category}
                  onChange={(e) => setUploadForm({ ...uploadForm, category: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal appearance-none bg-white"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-6">
              <button
                onClick={resetUploadForm}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                disabled={uploading || selectedFiles.length === 0}
                className="px-6 py-2 rounded-lg font-semibold text-white transition-colors disabled:opacity-50"
                style={{ backgroundColor: '#b79458' }}
              >
                {uploading ? (
                  <span className="flex items-center">
                    <Loader className="animate-spin mr-2" size={18} />
                    Uploading...
                  </span>
                ) : (
                  `Upload ${selectedFiles.length} Image${selectedFiles.length !== 1 ? 's' : ''}`
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-heading font-bold mb-4" style={{ color: '#13362e' }}>
              Delete Image?
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this image? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setDeleteModal(null)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteModal)}
                className="px-4 py-2 rounded-lg text-white hover:bg-red-600 transition-colors"
                style={{ backgroundColor: '#ef4444' }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GalleryManager
