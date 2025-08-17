import { MainLayout } from "@/components/layout/main-layout";

export default function PromptStudioPage() {
  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Prompt Studio</h1>
          <p className="text-gray-600">Build, test, and optimize your AI prompts</p>
        </div>
        <div className="text-center py-16">
          <p className="text-lg text-gray-500">Prompt Studio - Coming Soon</p>
        </div>
      </div>
    </MainLayout>
  );
}
