export default function NotFoundPage() {
  return (
    <div className="max-w-screen overflow-x-hidden">
      <div className="grid min-h-dvh grid-cols-1 justify-center px-10 pt-12">
        <div className="text-foreground">
          <div className="flex h-[calc(100vh-3.5rem)] items-center justify-center">
            <div className="flex flex-auto flex-col items-center justify-center px-4 text-center sm:flex-row">
              <h1 className="text-2xl font-extrabold tracking-tight text-muted-foreground sm:mr-6 sm:border-r sm:pr-6 sm:text-3xl">
                404
              </h1>
              <h2 className="mt-2 text-gray-700 sm:mt-0 dark:text-gray-400">
                This page could not be found.
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
