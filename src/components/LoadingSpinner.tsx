
export default function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-thai-blue/10 to-thai-gold/10">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-thai-gold"></div>
    </div>
  )
}
