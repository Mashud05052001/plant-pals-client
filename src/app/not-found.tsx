import Link from "next/link";
import StatusScreen, {
  primaryActionClass,
  secondaryActionClass,
} from "../components/shared/StatusScreen";

export default function NotFound() {
  return (
    <StatusScreen
      emoji="🍂"
      code="404"
      title="This page has wilted"
      message="We couldn't find the page you were looking for. It may have been moved, deleted or never planted."
      actions={
        <>
          <Link href="/" className={primaryActionClass}>
            Back to the news feed
          </Link>
          <Link href="/gallery" className={secondaryActionClass}>
            Browse the gallery
          </Link>
        </>
      }
    />
  );
}
