import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { team } from "@/content/team";
import { articles } from "@/content/articles";

export const metadata = {
  title: "Think-Lab",
  description:
    "Expert panel and knowledge resources from SpatioAgri's research team. Insights on remote sensing, soil health, operations, and agricultural technology.",
};

export default function ThinkLabPage() {
  const expertPanel = team.slice(0, 6);

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Think-Lab</h1>
          <p className="text-lg text-muted-foreground">
            Our expert panel and knowledge resources. Insights, research, and
            best practices from our team of agronomists, geomatics engineers,
            and field operations specialists.
          </p>
        </div>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Expert Panel</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {expertPanel.map((expert, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{expert.name}</CardTitle>
                  <CardDescription className="font-medium text-agri-green">
                    {expert.role}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {expert.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-center mb-8">Knowledge</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {articles.map((article, index) => (
              <Card key={index} className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">{article.title}</CardTitle>
                  <CardDescription>
                    {new Date(article.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}{" "}
                    · {article.author}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {article.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 bg-muted rounded-md text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
