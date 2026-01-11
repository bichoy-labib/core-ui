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

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Magic Colors</h2>
        <div className="flex gap-4 flex-wrap">
          <Button
            text="Purple Magic"
            variant="custom"
            magic={{
              color: "#8B5CF6",
              textColor: "white"
            }}
          />
          <Button
            text="Green Magic"
            variant="custom"
            magic={{
              color: "#10B981",
              textColor: "white"
            }}
          />
          <Button
            text="Orange Magic"
            variant="custom"
            magic={{
              color: "#F59E0B",
              textColor: "black"
            }}
          />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Magic Sizes</h2>
        <div className="flex gap-4 items-center flex-wrap">
          <Button
            text="Tiny Magic"
            variant="custom"
            magic={{
              color: "#3B82F6",
              textColor: "white",
              size: {
                height: "24px",
                padding: "0 8px",
                fontSize: "10px"
              }
            }}
          />
          <Button
            text="Huge Magic"
            variant="custom"
            magic={{
              color: "#EF4444",
              textColor: "white",
              size: {
                height: "60px",
                padding: "0 32px",
                fontSize: "20px"
              }
            }}
          />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Magic Animations</h2>
        <div className="flex gap-4 flex-wrap">
          <Button text="Pulse" magic={{ animation: "pulse" }} />
          <Button text="Bounce" magic={{ animation: "bounce" }} variant="secondary" />
          <Button text="Spin" magic={{ animation: "spin" }} variant="outline" />
          <Button text="Ping" magic={{ animation: "ping" }} variant="ghost" />
          <Button text="Wiggle" magic={{ animation: "wiggle" }} variant="destructive" />
          <Button text="Shake"
            variant="custom"
            magic={{
              color: "#F59E0B",
              textColor: "white",
              animation: "shake"
            }}
          />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Ultimate Magic Button</h2>
        <Button
          text="🚀 App"
          variant="custom"
          icon={<span>✨</span>}
          iconPosition="left"
          magic={{
            color: "linear-gradient(45deg, #FF6B6B, #4ECDC4)",
            textColor: "black",
            size: {
              height: "50px",
              padding: "0 24px",
              fontSize: "16px"
            },
            animation: "pulse",
            styles: {
              borderRadius: "25px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
              fontWeight: "bold",
              textTransform: "uppercase",
              letterSpacing: "1px"
            }
          }}
        />
      </div>
    </div>
  );
}