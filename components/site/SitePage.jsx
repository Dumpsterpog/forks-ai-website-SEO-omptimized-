import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import SiteStyles from "@/components/site/SiteStyles";
import { lexend } from "@/components/site/theme";

// Any page in the home page's style: the nav, the page, the one footer.
export default function SitePage({ where, children }) {
  return (
    <div className={`sx-root ${lexend.variable}`}>
      <SiteStyles />
      <SiteNav where={`${where}_nav`} />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
