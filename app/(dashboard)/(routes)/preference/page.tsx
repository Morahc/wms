import PreferenceForm from "@/features/preference/components/preference-form";

export default function PreferencePage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="page-title">User Preference</h2>
        <p className="text-muted-foreground">
          Customize the appearance of the app. Automatically switch between day and night themes.
        </p>
      </div>
      <PreferenceForm />
    </div>
  );
}
