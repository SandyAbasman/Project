import { useState, useRef } from "react"
import { ArrowUpFromLine } from "lucide-react"


export default function CreateBlogPost({onCancel}) {
  const [formData, setFormData] = useState({
    title: "",
    keyword: "",
    description: "",
    images: [],
  })
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // Handle file selection
  const handleFileSelect = (e) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files)
      const validFiles = selectedFiles.filter((file) => {
        const isValidType = ["image/png", "image/jpeg", "image/jpg"].includes(file.type)
        const isValidSize = file.size <= 10 * 1024 * 1024 // 10MB
        return isValidType && isValidSize
      })

      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, ...validFiles],
      }))
    }
  }

  // Handle drag events
  const handleDragEnter = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files)
      const validFiles = droppedFiles.filter((file) => {
        const isValidType = ["image/png", "image/jpeg", "image/jpg"].includes(file.type)
        const isValidSize = file.size <= 10 * 1024 * 1024 // 10MB
        return isValidType && isValidSize
      })

      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, ...validFiles],
      }))
    }
  }

  // Trigger file input click
  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  // Remove image
  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  // Form submission handlers
  const handleSaveDraft = () => {
    console.log("Saving draft:", formData)
    // Implement save draft functionality
  }

  const handlePublish = () => {
    console.log("Publishing:", formData)
    // Implement publish functionality
  }

  const handleSchedule = () => {
    console.log("Scheduling:", formData)
    // Implement schedule functionality
  }

  const handlePreview = () => {
    console.log("Previewing:", formData)
    // Implement preview functionality
  }

  const handleCancel = () => {
    // Reset form or navigate away
    setFormData({
      title: "",
      keyword: "",
      description: "",
      images: [],
    })
    if (onCancel) {
      onCancel()
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 bg-white">
      <div className="mb-6">
        <h1 className="text-Semi-bold-Headline-Large text-primary-10">Create a New Blog Post</h1>
        <p className="text-neutral-40 text-Regular-Body-Large mt-1">Craft engaging articles for Uwa&apos;s audience.</p>
      </div>

      <div className="space-y-6">
        {/* Blog Title */}
        <div>
          <label htmlFor="title" className="block text-neutral-40 text-Regular-Body-Medium mb-1">
            Blog Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-[#B3B3B3] rounded focus:outline-none focus:ring-2  focus:border-primary-40"
          />
        </div>

        {/* Keyword */}
        <div>
          <label htmlFor="keyword" className="block text-neutral-40 text-Regular-Body-Medium mb-1">
            Keyword
          </label>
          <input
            type="text"
            id="keyword"
            name="keyword"
            value={formData.keyword}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-[#B3B3B3] rounded focus:outline-none focus:ring-2  focus:border-primary-40"
          />
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-neutral-40 text-Regular-Body-Medium mb-1">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows={6}
            className="w-full px-3 py-2 border border-[#B3B3B3] rounded focus:outline-none focus:ring-2  focus:border-primary-40"
          />
        </div>

        {/* Blog Images */}
        <div>
          <label className="block text-neutral-40 text-Regular-Body-Medium mb-1">Blog Images</label>
          <div
            onClick={handleUploadClick}
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded p-8 text-center cursor-pointer transition-colors ${
              isDragging ? "border-primary-40 bg-primary-40" : "border-[#B3B3B3] hover:border-primary-40"
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              multiple
              accept=".png,.jpg,.jpeg"
              className="hidden"
            />
            <div className="flex flex-col items-center justify-center text-Regular-Body-Large text-primary-10">
              <ArrowUpFromLine className="h-10 w-10 text-primary-40 mb-2" />
              <p>Upload files or drag and drop</p>
              <p className=" mt-1">PNG, JPG up to 10MB</p>
            </div>
          </div>

          {/* Preview of uploaded images */}
          {formData.images.length > 0 && (
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {formData.images.map((file, index) => (
                <div key={index} className="relative group">
                  <img
                    src={URL.createObjectURL(file) || "/placeholder.svg"}
                    alt={`Upload ${index + 1}`}
                    className="h-24 w-full object-cover rounded"
                  />
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center md:justify-end gap-3 pt-4">
          <button
            onClick={handleCancel}
            className="px-5 py-2 border border-[#B3B3B3] rounded-full text-neutral-40 hover:bg-neutral-90 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all ease-in-out"
          >
            Cancel
          </button>
          <button
            onClick={handlePreview}
            className="px-5 py-2 border border-primary-40 rounded-full text-primary-40 hover:bg-primary-40 hover:text-primary-100 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all ease-in-out"
          >
            Preview
          </button>
          <button
            onClick={handleSchedule}
            className="px-5 py-2 border border-primary-40 rounded-full text-primary-40 hover:bg-primary-40 focus:outline-none focus:ring-2 focus:ring-offset-2 hover:text-primary-100 transition-all ease-in-out"
          >
            Schedule
          </button>
          <button
            onClick={handleSaveDraft}
            className="px-5 py-2 border border-primary-40 rounded-full text-primary-40 hover:bg-primary-40 focus:outline-none focus:ring-2 focus:ring-offset-2 hover:text-primary-100 transition-all ease-in-out"
          >
            Save Draft
          </button>
          <button
            onClick={handlePublish}
            className="px-5 py-2 bg-primary-40 border border-primary-40 rounded-full text-white hover:bg-primary-100 hover:text-primary-40 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all ease-in-out "
          >
            Publish Now
          </button>
        </div>
      </div>
    </div>
  )
}

