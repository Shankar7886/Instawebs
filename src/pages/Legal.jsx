import { Link } from "react-router-dom";
import { PageHero, Notice } from "../components/ui";
import { SITE, isPlaceholder } from "../data/site";

function Ph({ value }) {
  return isPlaceholder(value) ? (
    <mark className="rounded bg-ember-100 px-1 text-ember-700">[{value.replace("PLACEHOLDER: ", "")}]</mark>
  ) : (
    <>{value}</>
  );
}

function LegalPage({ eyebrow, title, children }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title}>
        <p className="text-sm">
          Effective: <Ph value={SITE.policyDates.effective} /> · Last updated: <Ph value={SITE.policyDates.updated} />
        </p>
      </PageHero>
      <div className="container-site max-w-3xl py-10">
        <Notice tone="warn" title="Draft">
          This policy describes the site as it works during the pre-launch preview. It will be reviewed by legal counsel and updated before paid plans launch.
        </Notice>
        <div className="prose-site mt-8">{children}</div>
      </div>
    </>
  );
}

export function Privacy() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy policy">
      <p>
        This policy explains what information {SITE.name} (“we”, “us”), operated by <Ph value={SITE.contact.legalName} />, collects when you use this website, and how we use it.
      </p>
      <h2>What we collect today</h2>
      <p>During the pre-launch preview, we don't collect personal information on our servers. Specifically:</p>
      <ul>
        <li>There are no accounts or sign-ins.</li>
        <li>We don't use analytics, advertising or third-party tracking scripts, and we don't set cookies.</li>
        <li>
          Your shortlist, comparison and any form you submit are saved in your browser's local storage under keys beginning <code>tripcore:</code>. They stay on your device and are never sent to us.
        </li>
      </ul>
      <p>
        Our hosting provider, <Ph value={SITE.contact.hosting} />, may keep standard server logs (such as IP address, browser type and the pages requested) for security and reliability. These logs are kept for <Ph value="PLACEHOLDER: log retention period" />.
      </p>
      <h2>Clearing your data</h2>
      <p>You can delete everything stored by this site at any time by clearing site data for this domain in your browser settings.</p>
      <h2>After launch</h2>
      <p>
        When accounts, reviews, newsletters and vendor features launch, we'll collect the information needed to run them. We'll update this policy before that happens and explain what changes. We will process personal data in line with India's Digital Personal Data Protection Act, 2023 and other applicable law.
      </p>
      <h2>Your rights</h2>
      <p>Once we hold personal data about you, you'll be able to ask for access, correction or deletion, and to withdraw consent, by contacting us.</p>
      <h2>Grievance officer</h2>
      <p>
        Name and designation: <Ph value={SITE.contact.grievanceOfficer} />
        <br />
        Email: <Ph value={SITE.contact.email} />
        <br />
        Address: <Ph value={SITE.contact.address} />
        <br />
        We acknowledge complaints within 48 hours and aim to resolve them within one month.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about this policy? <Link to="/contact">Contact us</Link>.
      </p>
    </LegalPage>
  );
}

export function Terms() {
  return (
    <LegalPage eyebrow="Legal" title="Terms of use">
      <p>
        These terms apply to your use of the {SITE.name} website, operated by <Ph value={SITE.contact.legalName} />. By using the site, you agree to them.
      </p>
      <h2>Preview status</h2>
      <p>The site is a pre-launch preview. Product listings are sample data that hasn't been verified with vendors. Don't rely on them for purchasing decisions without confirming details with the vendor.</p>
      <h2>Using the directory</h2>
      <ul>
        <li>You may browse, compare and share pages for your own business research.</li>
        <li>Don't scrape, copy at scale or republish directory content without written permission.</li>
        <li>Don't attempt to disrupt or gain unauthorised access to the site.</li>
      </ul>
      <h2>Vendor content</h2>
      <p>Once listings are claimed, vendors are responsible for the accuracy of facts they submit. Our editors may edit or decline submissions that are misleading or don't follow our guidelines.</p>
      <h2>No warranty</h2>
      <p>The site is provided “as is”. We work to keep information accurate but don't guarantee it is complete, current or error-free.</p>
      <h2>Liability</h2>
      <p>To the extent permitted by law, we aren't liable for losses arising from your use of the site or from decisions made using its content.</p>
      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of India. Courts at <Ph value={SITE.contact.jurisdiction} /> have jurisdiction.
      </p>
    </LegalPage>
  );
}

export function RefundPolicy() {
  return (
    <LegalPage eyebrow="Legal" title="Refund policy">
      <p>Nothing can be bought on {SITE.name} yet, so there is nothing to refund.</p>
      <h2>When paid plans launch</h2>
      <p>Before vendor plans go on sale, we'll publish a refund policy here covering:</p>
      <ul>
        <li>Cancellation of monthly and annual plans.</li>
        <li>Refunds for unused periods, if any.</li>
        <li>How to request a refund and how long it takes.</li>
      </ul>
      <p>Buyers never pay to use the directory, so this policy applies only to vendors.</p>
    </LegalPage>
  );
}

export function ReviewGuidelines() {
  return (
    <LegalPage eyebrow="Guidelines" title="Review guidelines">
      <p>Reviews open at launch. These guidelines explain what we'll publish and what we won't, so buyers and vendors know the rules in advance.</p>
      <h2>Who can review</h2>
      <ul>
        <li>People who have used the product at work in the last 12 months.</li>
        <li>Reviewers must verify through a work email or proof of use.</li>
        <li>One review per person per product. You can update it later.</li>
      </ul>
      <h2>Who can't review</h2>
      <ul>
        <li>Employees, investors, resellers or partners of the vendor.</li>
        <li>Employees of a competing vendor.</li>
        <li>Anyone offered payment or a reward in exchange for a positive review.</li>
      </ul>
      <h2>What a good review includes</h2>
      <ul>
        <li>What you used the product for and for how long.</li>
        <li>What works well and what doesn't.</li>
        <li>Who you'd recommend it to, and who you wouldn't.</li>
      </ul>
      <h2>What we remove</h2>
      <ul>
        <li>Personal attacks, hate speech or harassment.</li>
        <li>Private information about individuals.</li>
        <li>Content that isn't about the product, such as unrelated complaints or promotion.</li>
      </ul>
      <h2>Vendors and reviews</h2>
      <p>Vendors can respond publicly to any review on their product. They can't edit, hide or remove reviews, and paying for a plan doesn't change how reviews are moderated or displayed.</p>
      <h2>Incentives</h2>
      <p>Vendors may invite customers to review, but must invite all customers equally and not only happy ones. Any incentive must be offered whether the review is positive or negative, and reviews written for an incentive will be labelled.</p>
    </LegalPage>
  );
}
