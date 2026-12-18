import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
  render,
} from "@react-email/components"

export type EmailContent = {
  heading: string
  paragraphs: string[]
  action?: { label: string; url: string }
}

const colors = {
  page: "#FAFAFA",
  card: "#FFFFFF",
  border: "#E4E4E7",
  heading: "#09090B",
  text: "#3F3F46",
  muted: "#71717A",
  primary: "#4F46E5",
}

const font =
  "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"

export function EmailLayout({ heading, paragraphs, action }: EmailContent) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{paragraphs[0] ?? heading}</Preview>
      <Body
        style={{ margin: 0, backgroundColor: colors.page, fontFamily: font }}
      >
        <Container
          style={{ maxWidth: "520px", margin: "0 auto", padding: "40px 16px" }}
        >
          <Section style={{ paddingBottom: "24px" }}>
            <Img
              src="cid:taskforge-logo"
              width="28"
              height="28"
              alt="TaskForge"
              style={{ display: "inline-block", verticalAlign: "middle" }}
            />
            <span
              style={{
                marginLeft: "10px",
                fontSize: "16px",
                fontWeight: 700,
                color: colors.heading,
                verticalAlign: "middle",
              }}
            >
              TaskForge
            </span>
          </Section>

          <Section
            style={{
              backgroundColor: colors.card,
              border: `1px solid ${colors.border}`,
              borderRadius: "12px",
              padding: "32px",
            }}
          >
            <Heading
              as="h1"
              style={{
                margin: "0 0 16px",
                fontSize: "20px",
                lineHeight: "28px",
                fontWeight: 600,
                color: colors.heading,
              }}
            >
              {heading}
            </Heading>
            {paragraphs.map((paragraph) => (
              <Text
                key={paragraph}
                style={{
                  margin: "0 0 16px",
                  fontSize: "14px",
                  lineHeight: "22px",
                  color: colors.text,
                  whiteSpace: "pre-line",
                }}
              >
                {paragraph}
              </Text>
            ))}
            {action && (
              <>
                <Button
                  href={action.url}
                  style={{
                    marginTop: "8px",
                    padding: "12px 20px",
                    borderRadius: "8px",
                    backgroundColor: colors.primary,
                    color: "#FFFFFF",
                    fontSize: "14px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  {action.label}
                </Button>
                <Text
                  style={{
                    margin: "24px 0 0",
                    fontSize: "12px",
                    lineHeight: "18px",
                    color: colors.muted,
                  }}
                >
                  If the button doesn&apos;t work, paste this link into your
                  browser:{" "}
                  <Link
                    href={action.url}
                    style={{ color: colors.primary, wordBreak: "break-all" }}
                  >
                    {action.url}
                  </Link>
                </Text>
              </>
            )}
          </Section>

          <Section style={{ paddingTop: "24px", textAlign: "center" }}>
            <Text
              style={{
                margin: 0,
                fontSize: "12px",
                lineHeight: "18px",
                color: colors.muted,
              }}
            >
              TaskForge · Projects, teams and roles in one place
            </Text>
            <Text
              style={{
                margin: "4px 0 0",
                fontSize: "12px",
                lineHeight: "18px",
                color: colors.muted,
              }}
            >
              You got this email because of activity on your TaskForge account.
              If that wasn&apos;t you, you can ignore it.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export async function renderEmail(content: EmailContent) {
  return render(<EmailLayout {...content} />)
}