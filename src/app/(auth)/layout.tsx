export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-grid px-6 py-12">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6">
        {children}
      </div>
    </div>
  );
}
