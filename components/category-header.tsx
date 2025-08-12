export function CategoryHeader() {
  return (
    <div className="bg-white rounded-lg p-8 mb-8 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Diagnostic Devices</h1>
          <p className="text-gray-600 text-lg">Professional diagnostic equipment for accurate medical assessments</p>
          <p className="text-sm text-gray-500 mt-2">Showing 1,247 products</p>
        </div>
        <div className="hidden md:block">
          <img src="/placeholder.svg?height=120&width=120" alt="Diagnostic Devices" className="w-24 h-24" />
        </div>
      </div>
    </div>
  )
}
