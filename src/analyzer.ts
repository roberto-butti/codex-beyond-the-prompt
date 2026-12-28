export type RuleResult = {
  rule: "page-title";
  status: "pass" | "warning";
  message: string;
};

export async function analyze(html: string): Promise<RuleResult[]> {
  let title = "";
  let foundTitle = false;

  const rewriter = new HTMLRewriter().on("head title", {
    text(chunk) {
      foundTitle = true;
      title += chunk.text;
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
  ];
}
