import { Link } from "@remix-run/react"
import { Button } from "~/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import { ExternalLink, Info } from "lucide-react"
import { useTranslation } from "react-i18next"

// The live departure feed (matrix, table and map) was retired when data
// collection stopped. The components and the useDepartures hook are kept in
// the codebase so the views can be reused for a historical replay later.
export default function Index() {
  const { t } = useTranslation()

  return (
    <div className="container mx-auto max-w-3xl py-8">
      <Card data-testid="live-data-ended">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="size-5" />
            {t("LiveEnded.Title")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>{t("LiveEnded.Intro")}</p>
          <p className="text-muted-foreground">{t("LiveEnded.Archive")}</p>
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link to="/insights">{t("Links.Insights")}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/pita">{t("Links.PITA")}</Link>
            </Button>
            <Button asChild variant="outline">
              <a
                href="https://data.mvg.auch.cool"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1"
              >
                {t("LiveEnded.Dataset")}
                <ExternalLink className="size-3" />
              </a>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            {t("LiveEnded.Outlook")}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
