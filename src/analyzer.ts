export type RuleResult = {
  rule: "page-title" | "meta-description" | "viewport" | "html-lang";
  status: "pass" | "warning";
  message: string;
};

export async function analyze(html: string): Promise<RuleResult[]> {
  let title = "";
  let foundTitle = false;
  let hasDescription = false;
  let hasViewport = false;
  let hasHtmlLang = false;

  const rewriter = new HTMLRewriter()
    .on("html", {
      element(element) {
        hasHtmlLang = (element.getAttribute("lang")?.trim().length ?? 0) > 0;
      },
    })
    .on("head title", {
      text(chunk) {
        foundTitle = true;
        title += chunk.text;
      },
    })
    .on("head meta", {
      element(element) {
        if (element.getAttribute("name")?.toLowerCase() === "viewport") {
          hasViewport = true;
        }
        if (
          element.getAttribute("name")?.toLowerCase() === "description" &&
          (element.getAttribute("content")?.trim().length ?? 0) > 0
        ) {
          hasDescription = true;
        }
      },
    });

  await rewriter.transform(new Response(html)).text();
  const hasTitle = foundTitle && title.trim().length > 0;

  return [
    {
      rule: "page-title",
      status: hasTitle ? "pass" : "warning",
      message: hasTitle
        ? "Page title is present"
        : "Missing or empty page title",
    },
    {
      rule: "meta-description",
      status: hasDescription ? "pass" : "warning",
      message: hasDescription
        ? "Meta description is present"
        : "Missing or empty meta description",
    },
    {
      rule: "viewport",
      status: hasViewport ? "pass" : "warning",
      message: hasViewport
        ? "Viewport meta tag is present"
        : "Missing viewport meta tag",
    },
    {
      rule: "html-lang",
      status: hasHtmlLang ? "pass" : "warning",
      message: hasHtmlLang
        ? "HTML lang attribute is present"
        : "Missing or empty HTML lang attribute",
    },
  ];
}
