import burpSuiteIcon from "@/assets/icon burpsuite.svg";
import censysIcon from "@/assets/censys icon.png";
import gitIcon from "@/assets/icon git.png";
import githubIcon from "@/assets/icon github.png";
import harvesterIcon from "@/assets/harvester icon.svg";
import intruderIcon from "@/assets/intruder icon.png";
import kaliLinuxIcon from "@/assets/icon kali-linux.png";
import netcatIcon from "@/assets/icon netcat.png";
import nmapIcon from "@/assets/icon nmap.png";
import owaspZapIcon from "@/assets/icon owasp zap.png";
import spiderfootIcon from "@/assets/spiderfoot icon.png";
import sqlmapIcon from "@/assets/Sqlmap icon.png";
import wiresharkIcon from "@/assets/icon wireshark.png";
import { IconCloud } from "@/components/ui/icon-cloud";

const images = [
  burpSuiteIcon,
  censysIcon,
  harvesterIcon,
  intruderIcon,
  spiderfootIcon,
  sqlmapIcon,
  nmapIcon,
  wiresharkIcon,
  kaliLinuxIcon,
  netcatIcon,
  owaspZapIcon,
  gitIcon,
  githubIcon,
];

export function IconCloudDemo() {
  return (
    <div className="relative flex size-full items-center justify-center overflow-visible">
      <IconCloud images={images} width={580} height={580} />
    </div>
  );
}

