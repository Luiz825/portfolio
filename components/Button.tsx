import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
export function ButtonOutline() {
  return (
  <Button asChild>
    <a href="/Luiz_resume.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
    <ExternalLink size={16}/>
    
    </a>

  </Button>
  )
}