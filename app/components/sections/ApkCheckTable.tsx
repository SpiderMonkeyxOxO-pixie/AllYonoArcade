import Link from "next/link";
import { APK_CHECKS } from "../../lib/apk-checks";

/** Every app file we have opened: package name, version and the site that served it. */
export default function ApkCheckTable() {
  const cell = "px-3 sm:px-4 py-3 text-[var(--color-ink-400)]";
  return (
    <div className="not-prose overflow-x-auto rounded-2xl border border-white/10">
      <table className="w-full min-w-[620px] border-collapse text-[13px] sm:text-[14px]">
        <thead>
          <tr className="bg-white/[0.04]">
            {["App", "Package name", "Version", "File served by"].map((h) => (
              <th key={h} scope="col" className="px-3 sm:px-4 py-3 text-left font-semibold text-[#f3f5ff] whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {APK_CHECKS.map((a) => (
            <tr key={a.packageName} className="border-t border-white/[0.06]">
              <th scope="row" className="px-3 sm:px-4 py-3 text-left font-medium text-[var(--color-ink-200)]">
                {a.slug ? (
                  <Link href={`/all-games/${a.slug}`} className="underline underline-offset-2">
                    {a.name}
                  </Link>
                ) : (
                  a.name
                )}
              </th>
              <td className={cell}>
                <code>{a.packageName}</code>
              </td>
              <td className={cell}>{a.version}</td>
              <td className={cell}>{a.site}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
