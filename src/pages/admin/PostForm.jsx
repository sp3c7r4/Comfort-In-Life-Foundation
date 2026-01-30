import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'
import { useDropzone } from 'react-dropzone'
import { useAdmin } from '../../contexts/AdminContext'
import api from '../../services/api'
import { ArrowLeft, Save, Send, Eye, X, Upload, Loader } from 'lucide-react'
import { toast } from 'react-toastify'
import Card from '../../components/common/Card'

const PostForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = !!id
  const { categories, fetchCategories, user } = useAdmin()
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [featuredImage, setFeaturedImage] = useState(null)
  const [uploadingImage, setUploadingImage] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      slug: '',
      content: '',
      excerpt: '',
      categories: [],
      tags: [],
      status: 'draft',
      publishDate: new Date().toISOString().split('T')[0],
    },
  })

  const title = watch('title')
  const content = watch('content')

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    if (isEdit) {
      loadPost()
    }
  }, [id])

  useEffect(() => {
    // Auto-generate slug from title
    if (title && !isEdit) {
      const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
      setValue('slug', slug)
    }
  }, [title, isEdit, setValue])

  const loadPost = async () => {
    try {
      setLoading(true)
      const response = await api.getPost(id)
      const post = response.data
      setValue('title', post.title)
      setValue('slug', post.slug)
      setValue('content', post.content)
      setValue('excerpt', post.excerpt || '')
      setValue('categories', post.categories?.map((c) => c._id) || [])
      setValue('tags', post.tags || [])
      setValue('status', post.status)
      setValue('publishDate', post.publishDate ? post.publishDate.split('T')[0] : new Date().toISOString().split('T')[0])
      if (post.featuredImage?.url) {
        setFeaturedImage(post.featuredImage.url)
      }
    } catch (error) {
      toast.error('Failed to load post')
      navigate('/admin/posts')
    } finally {
      setLoading(false)
    }
  }

  const onDrop = async (acceptedFiles) => {
    const file = acceptedFiles[0]
    if (file) {
      setUploadingImage(true)
      try {
        const response = await api.uploadImage(file)
        setFeaturedImage(response.data.url)
        toast.success('Image uploaded successfully')
      } catch (error) {
        toast.error('Failed to upload image')
      } finally {
        setUploadingImage(false)
      }
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp'],
    },
    maxSize: 5000000, // 5MB
  })

  const removeImage = () => {
    setFeaturedImage(null)
  }

  const onSubmit = async (data) => {
    setSaving(true)
    try {
      const postData = {
        ...data,
        featuredImage: featuredImage
          ? {
              url: featuredImage,
              alt: data.title,
            }
          : null,
        author: {
          name: user?.name || 'Admin',
          id: user?._id || '1',
        },
      }

      if (isEdit) {
        await api.updatePost(id, postData)
        toast.success('Post updated successfully!')
      } else {
        await api.createPost(postData)
        toast.success('Post created successfully!')
      }
      navigate('/admin/posts')
    } catch (error) {
      toast.error(isEdit ? 'Failed to update post' : 'Failed to create post')
    } finally {
      setSaving(false)
    }
  }

  const handleSaveDraft = async (data) => {
    setSaving(true)
    try {
      const postData = {
        ...data,
        status: 'draft',
        featuredImage: featuredImage
          ? {
              url: featuredImage,
              alt: data.title,
            }
          : null,
        author: {
          name: user?.name || 'Admin',
          id: user?._id || '1',
        },
      }

      if (isEdit) {
        await api.updatePost(id, postData)
        toast.success('Draft saved successfully!')
      } else {
        await api.createPost(postData)
        toast.success('Draft saved successfully!')
      }
    } catch (error) {
      toast.error('Failed to save draft')
    } finally {
      setSaving(false)
    }
  }

  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link', 'image'],
      ['blockquote', 'code-block'],
      [{ align: [] }],
      ['clean'],
    ],
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader className="animate-spin" size={32} style={{ color: '#47a5af' }} />
      </div>
    )
  }

  return (
    <div>
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/admin/posts')}
            className="text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-3xl font-heading font-bold" style={{ color: '#13362e' }}>
              {isEdit ? 'Edit Post' : 'Add New Post'}
            </h1>
            <p className="text-gray-600 mt-1">
              {isEdit ? 'Update your blog post' : 'Create a new blog post'}
            </p>
          </div>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleSubmit(handleSaveDraft)}
            disabled={saving}
            className="px-4 py-2 rounded-lg border-2 font-semibold transition-all duration-300 disabled:opacity-50"
            style={{ borderColor: '#13362e', color: '#13362e' }}
          >
            {saving ? <Loader className="animate-spin inline" size={18} /> : <Save size={18} className="inline mr-2" />}
            Save as Draft
          </button>
          <button
            onClick={handleSubmit(onSubmit)}
            disabled={saving}
            className="px-4 py-2 rounded-lg font-semibold text-white transition-all duration-300 disabled:opacity-50 hover:shadow-lg"
            style={{ backgroundColor: '#b79458' }}
          >
            {saving ? (
              <Loader className="animate-spin inline" size={18} />
            ) : (
              <Send size={18} className="inline mr-2" />
            )}
            {isEdit ? 'Update' : 'Publish'}
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Title */}
        <Card>
          <label htmlFor="title" className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
            Post Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            type="text"
            {...register('title', {
              required: 'Title is required',
              minLength: { value: 10, message: 'Title must be at least 10 characters' },
            })}
            className={`w-full px-4 py-3 rounded-lg border ${
              errors.title ? 'border-red-500' : 'border-gray-300'
            } focus:outline-none focus:ring-2 focus:ring-teal text-lg`}
            placeholder="Enter post title"
          />
          {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
        </Card>

        {/* Slug */}
        <Card>
          <label htmlFor="slug" className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
            URL Slug
          </label>
          <div className="flex items-center">
            <span className="text-gray-500 mr-2">yoursite.com/blog/</span>
            <input
              id="slug"
              type="text"
              {...register('slug', {
                required: 'Slug is required',
                pattern: {
                  value: /^[a-z0-9-]+$/,
                  message: 'Slug can only contain lowercase letters, numbers, and hyphens',
                },
              })}
              className={`flex-1 px-4 py-2 rounded-lg border ${
                errors.slug ? 'border-red-500' : 'border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-teal`}
              placeholder="post-url-slug"
            />
          </div>
          {errors.slug && <p className="text-red-500 text-sm mt-1">{errors.slug.message}</p>}
        </Card>

        {/* Featured Image */}
        <Card>
          <label className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
            Featured Image
          </label>
          {featuredImage ? (
            <div className="relative">
              <img src={featuredImage} alt="Featured" className="w-full h-64 object-cover rounded-lg" />
              <button
                type="button"
                onClick={removeImage}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          ) : (
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                isDragActive ? 'border-teal bg-teal bg-opacity-10' : 'border-gray-300 hover:border-teal'
              }`}
            >
              <input {...getInputProps()} />
              {uploadingImage ? (
                <div>
                  <Loader className="animate-spin mx-auto mb-2" size={32} style={{ color: '#47a5af' }} />
                  <p className="text-gray-600">Uploading...</p>
                </div>
              ) : (
                <div>
                  <Upload size={48} className="mx-auto mb-2 text-gray-400" />
                  <p className="text-gray-600 mb-1">
                    {isDragActive ? 'Drop image here' : 'Drag & drop image here, or click to select'}
                  </p>
                  <p className="text-sm text-gray-500">Recommended: 1200x630px (Max 5MB)</p>
                </div>
              )}
            </div>
          )}
        </Card>

        {/* Content Editor */}
        <Card>
          <label className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
            Content <span className="text-red-500">*</span>
          </label>
          <Controller
            name="content"
            control={control}
            rules={{ required: 'Content is required', minLength: { value: 100, message: 'Content must be at least 100 characters' } }}
            render={({ field }) => (
              <div>
                <ReactQuill
                  theme="snow"
                  modules={quillModules}
                  value={field.value}
                  onChange={field.onChange}
                  style={{ minHeight: '400px' }}
                />
                <div className="mt-2 text-sm text-gray-500">
                  {content?.replace(/<[^>]*>/g, '').length || 0} characters
                </div>
              </div>
            )}
          />
          {errors.content && <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>}
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Excerpt */}
          <Card className="lg:col-span-2">
            <label htmlFor="excerpt" className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
              Excerpt
            </label>
            <textarea
              id="excerpt"
              rows={4}
              {...register('excerpt', { maxLength: { value: 200, message: 'Excerpt must be 200 characters or less' } })}
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.excerpt ? 'border-red-500' : 'border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-teal resize-none`}
              placeholder="Brief summary for blog listing page"
            />
            {errors.excerpt && <p className="text-red-500 text-sm mt-1">{errors.excerpt.message}</p>}
            <p className="text-sm text-gray-500 mt-1">Leave empty to auto-generate from content</p>
          </Card>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Categories */}
            <Card>
              <label className="block text-sm font-semibold mb-3" style={{ color: '#13362e' }}>
                Categories <span className="text-red-500">*</span>
              </label>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {categories.map((category) => (
                  <label key={category._id} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      value={category._id}
                      {...register('categories', { required: 'Select at least one category' })}
                      className="rounded border-gray-300 text-teal focus:ring-teal"
                    />
                    <span className="text-sm text-gray-700">{category.name}</span>
                  </label>
                ))}
              </div>
              {errors.categories && (
                <p className="text-red-500 text-sm mt-1">{errors.categories.message}</p>
              )}
            </Card>

            {/* Tags */}
            <Card>
              <label htmlFor="tags" className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
                Tags
              </label>
              <input
                id="tags"
                type="text"
                {...register('tags')}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal"
                placeholder="tag1, tag2, tag3"
              />
              <p className="text-sm text-gray-500 mt-1">Separate tags with commas</p>
            </Card>

            {/* Status */}
            <Card>
              <label className="block text-sm font-semibold mb-3" style={{ color: '#13362e' }}>
                Status
              </label>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    value="draft"
                    {...register('status')}
                    className="text-teal focus:ring-teal"
                  />
                  <span className="text-sm text-gray-700">Draft</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    value="published"
                    {...register('status')}
                    className="text-teal focus:ring-teal"
                  />
                  <span className="text-sm text-gray-700">Published</span>
                </label>
              </div>
            </Card>

            {/* Publish Date */}
            <Card>
              <label htmlFor="publishDate" className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
                Publish Date
              </label>
              <input
                id="publishDate"
                type="date"
                {...register('publishDate')}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal"
              />
            </Card>
          </div>
        </div>
      </form>
    </div>
  )
}

export default PostForm

