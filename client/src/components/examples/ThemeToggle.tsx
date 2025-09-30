import ThemeToggle from '../ThemeToggle';

export default function ThemeToggleExample() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-bold">Theme Toggle</h2>
        <p className="text-muted-foreground">Click the button to switch themes</p>
        <ThemeToggle />
      </div>
    </div>
  );
}
