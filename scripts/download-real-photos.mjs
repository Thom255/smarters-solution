import fs from "node:fs";
import path from "node:path";
import https from "node:https";

const imagesToDownload = [
  {
    url: "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?auto=format&fit=crop&w=1200&q=85",
    dest: "public/images/hero-tech-consultant.jpg",
    label: "Hero African Tech Consultant with Laptop",
  },
  {
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    dest: "public/images/architecture/modern-headquarters.jpg",
    label: "Modern Glass Commercial Headquarters Architecture",
  },
  {
    url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85",
    dest: "public/images/architecture/office-meeting.jpg",
    label: "Modern Corporate Meeting Room",
  },
  {
    url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    dest: "public/images/services/software-development.jpg",
    label: "Software Developer Workspace",
  },
  {
    url: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
    dest: "public/images/services/it-consulting.jpg",
    label: "IT Consulting Client Strategy Session",
  },
  {
    url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    dest: "public/images/services/cybersecurity.jpg",
    label: "Cybersecurity Threat Monitoring",
  },
  {
    url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    dest: "public/images/services/cloud-solutions.jpg",
    label: "High Density Cloud Data Center Infrastructure",
  },
  {
    url: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=800&q=80",
    dest: "public/images/services/it-support.jpg",
    label: "IT Support Technician at Workstation",
  },
  {
    url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    dest: "public/images/services/digital-transformation.jpg",
    label: "Digital Transformation & Connectivity",
  },
  {
    url: "https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?auto=format&fit=crop&w=1200&q=85",
    dest: "public/images/team/team-collaboration.jpg",
    label: "Tech Team Workplace Collaboration",
  },
  {
    url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    dest: "public/images/testimonials/mary-johnson.jpg",
    label: "Client Portrait - Mary Johnson",
  },
  {
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    dest: "public/images/testimonials/daniel-mrema.jpg",
    label: "Client Portrait - Daniel Mrema",
  },
  {
    url: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=400&q=80",
    dest: "public/images/testimonials/amina-hassan.jpg",
    label: "Client Portrait - Amina Hassan",
  },
  {
    url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
    dest: "public/images/contact-office.jpg",
    label: "Corporate Office & Tech Workplace",
  },
];

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const file = fs.createWriteStream(dest);

    const get = (targetUrl) => {
      https.get(targetUrl, (response) => {
        if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
          get(response.headers.location);
          return;
        }

        if (response.statusCode !== 200) {
          reject(new Error(`Failed to download ${targetUrl}: HTTP ${response.statusCode}`));
          return;
        }

        response.pipe(file);
        file.on("finish", () => {
          file.close(resolve);
        });
      }).on("error", (err) => {
        fs.unlink(dest, () => reject(err));
      });
    };

    get(url);
  });
}

async function main() {
  console.log("Starting real photography download...");
  for (const item of imagesToDownload) {
    process.stdout.write(`Downloading: ${item.label} -> ${item.dest}... `);
    try {
      await downloadFile(item.url, item.dest);
      const stat = fs.statSync(item.dest);
      console.log(`OK (${(stat.size / 1024).toFixed(1)} KB)`);
    } catch (err) {
      console.error(`FAILED: ${err.message}`);
    }
  }
  console.log("Finished real photography download!");
}

main();
