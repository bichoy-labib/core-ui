import Button from "@/components/Button";

export default function Home() {
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold mb-6">Button Design System</h1>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Variants</h2>
        <div className="flex gap-4 flex-wrap">
          <Button text="Primary" variant="primary" />
          <Button text="Secondary" variant="secondary" />
          <Button text="Outline" variant="outline" />
          <Button text="Ghost" variant="ghost" />
          <Button text="Destructive" variant="destructive" />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Sizes</h2>
        <div className="flex gap-4 items-center flex-wrap">
          <Button text="Extra Small" size="xs" />
          <Button text="Small" size="sm" />
          <Button text="Medium" size="md" />
          <Button text="Large" size="lg" />
          <Button text="Extra Large" size="xl" />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">States</h2>
        <div className="flex gap-4 flex-wrap">
          <Button text="Normal" />
          <Button text="Loading..." loading={true} />
          <Button text="Disabled" disabled={true} />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">With Icons</h2>
        <div className="flex gap-4 flex-wrap">
          <Button text="Save" icon={<span>💾</span>} iconPosition="left" />
          <Button
            text="Next"
            icon={<span>→</span>}
            iconPosition="right"
            variant="outline"
          />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Full Width</h2>
        <Button text="Full Width Button" fullWidth />
      </div>
    </div>
  );
}
