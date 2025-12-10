export function Footer() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="container flex flex-col sm:flex-row items-center justify-center py-6 gap-4">
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} VoiceMemos4You. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
