import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { LIFESTYLE_CATEGORIES } from "@/lib/questionnaires/mock-questionnaires"
import { toast } from "sonner"

export default function CategoriesPanel() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">
          Organize questions by wellness domain for scoring and doctor insights.
        </p>
        <Button size="sm" variant="outline" className="gap-1.5" onClick={() => toast.info("Category editor coming soon")}>
          <Plus className="w-3.5 h-3.5" /> Add Category
        </Button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {LIFESTYLE_CATEGORIES.map((cat) => (
          <Card key={cat.id} className="hover:border-primary/30 transition-colors">
            <CardHeader className="pb-2">
              <div className={`w-10 h-10 rounded-lg ${cat.color} mb-2`} />
              <CardTitle className="text-sm">{cat.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">{cat.questionCount} questions tagged</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
