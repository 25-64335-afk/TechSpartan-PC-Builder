const SAMPLE_BUILDS = {
  office: {
    title: "Everyday Use",
    min: 39999.99,
    max: 69999.99,
    parts: [
      "CPU: Intel i3 / Ryzen 3",
      "GPU: Integrated",
      "RAM: 8GB - 16GB",
      "Storage: 256GB SSD",
      "PSU: 450W",
    ],
  },
  content: {
    title: "Content Creation / Editing",
    min: 74999.99,
    max: 149000.99,
    parts: [
      "CPU: Intel i7 / Ryzen 7",
      "GPU: RTX 3060 / RX 6600 XT",
      "RAM: 32GB",
      "Storage: 1TB NVMe",
      "PSU: 650W Gold",
    ],
  },
  gaming: {
    title: "Gaming",
    min: 175000,
    max: 300000,
    parts: [
      "CPU: i5/i7 / Ryzen 5/7",
      "GPU: RTX 3060 - 4070",
      "RAM: 16GB - 32GB",
      "Storage: 1TB NVMe",
      "PSU: 650W - 750W",
    ],
  },
  prosumer: {
    title: "High-end / Prosumer",
    min: 12000,
    max: 40000,
    parts: [
      "CPU: Ryzen 9 / Intel i9",
      "GPU: RTX 4080/4090",
      "RAM: 64GB+",
      "Storage: 2TB NVMe",
      "PSU: 850W+ Platinum",
    ],
  },
};

function formatPHP(value) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  }).format(value);
}

document.addEventListener("DOMContentLoaded", () => {

  
  document.body.insertAdjacentHTML("beforeend", `
    <img src="six.webp" class="slide-img" id="slide-img" style="
      position: fixed;
      right: -400px;
      top: 50%;
      transform: translateY(-50%);
      width: 300px;
      transition: .4s ease;
      z-index: 9999;
    ">
  `);

  const form = document.getElementById("advisorForm");
  const resultBox = document.getElementById("result");
  const exampleList = document.getElementById("exampleList");

  if (!form || !resultBox || !exampleList) {
    console.error("Required elements not found!");
    return;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("username").value || "User";
    const useCase = document.getElementById("useCase").value;
    const budget = Number(document.getElementById("budget").value);

    const build = SAMPLE_BUILDS[useCase];

    let advice = "";
    if (budget < build.min) {
      advice = `Your budget (${formatPHP(budget)}) is below the recommended minimum (${formatPHP(build.min)}). Consider starting with lower components and upgrading later.`;
    } else if (budget > build.max) {
      advice = `Your budget (${formatPHP(budget)}) is high! You can upgrade to top-tier components.`;
    } else {
      advice = `Your budget fits perfectly for a ${build.title} build.`;
    }

    resultBox.classList.remove("hidden");
    resultBox.innerHTML = `
      <h3>Recommendation for you, ${name}</h3>
      <p><strong>Build Type:</strong> ${build.title}</p>
      <p><strong>Advice:</strong> ${advice}</p>

      <h4 style="margin-top:15px">Suggested Components:</h4>
      <ul>
        ${build.parts.map((p) => `<li>${p}</li>`).join("")}
      </ul>
    `;
  });

// mga builds-
  const PC_BUILDS = [
    {
      title: "Budget 10k-12k",
      description: "For students, office workers, or anyone who wants a simple, affordable PC.",
      priceRange: "₱10k–12k",
      img: "tenk.png", 
      parts: [
        { label: "CPU", value: "Ryzen 3 3200G", desc: "4-core, 8-thread CPU for office apps" },
        { label: "Motherboard", value: "A320 mATX", desc: "Budget motherboard compatible with CPU" },
        { label: "GPU", value: "Integrated Graphics", desc: "Best for office use" },
        { label: "RAM", value: "8GB DDR4", desc: "Good for multitasking" },
        { label: "Storage", value: "240–256GB SSD", desc: "Fast boot and load times" },
        { label: "PSU", value: "400–450W 80+", desc: "Stable basic power supply" },
        { label: "Case", value: "mATX Case", desc: "Includes 1 fan" },
        { label: "CPU Cooler", value: "Stock Cooler", desc: "" }
      ]
    },
    {
      title: "Budget 12k-15k",
      description: "For light gaming.",
      priceRange: "₱12k–15k",
      img: "twelvek.png",
      parts: [
        { label: "CPU", value: "Ryzen 5 5600G", desc: "6-core APU for gaming" },
        { label: "Motherboard", value: "A520 mATX", desc: "Perfect for Ryzen 5000 series" },
        { label: "GPU", value: "Vega 7 (Integrated)", desc: "Plays light games 720p–1080p" },
        { label: "RAM", value: "8–16GB DDR4", desc: "Better FPS & multitasking" },
        { label: "Storage", value: "500GB SSD", desc: "" },
        { label: "PSU", value: "450–500W 80+", desc: "Safe for APU builds" },
        { label: "Case", value: "mATX Case", desc: "Good airflow" },
        { label: "CPU Cooler", value: "Stock Cooler", desc: "" }
      ]
    },
    {
      title: "Budget 15k-18k",
      description: "For esports gaming or older AAA titles on low/medium settings.",
      priceRange: "₱15k - 18k",
      img: "seven.png", 
      parts: [
        { label: "CPU", value: "Ryzen 5 3600", desc: "Great for gaming & light streaming" },
        { label: "Motherboard", value: "B450 / B550 mATX", desc: "" },
        { label: "GPU", value: "GTX 1650 / RX 570", desc: "Perfect entry-level gaming GPUs" },
        { label: "RAM", value: "16GB DDR4", desc: "" },
        { label: "Storage", value: "500GB SSD", desc: "" },
        { label: "PSU", value: "500W 80+ Bronze", desc: "" },
        { label: "Case", value: "mATX Case (2 fans)", desc: "" },
        { label: "CPU Cooler", value: "Stock or 150–200 peso tower cooler", desc: "" }
      ]
    }
  ];

// load cards
  function loadExamples() {
    const useCaseBuilds = Object.values(SAMPLE_BUILDS).map((build) => {
      return {
        title: build.title,
        description: `${build.title} PC configuration`,
        priceRange: `${formatPHP(build.min)} - ${formatPHP(build.max)}`,
        img: `${build.title.toLowerCase().replace(/ /g, "")}.webp`, 
        parts: build.parts.map((part) => {
          const [label, ...valueParts] = part.split(':');
          return {
            label: label.trim(),
            value: valueParts.join(':').trim(),
            desc: ""
          };
        })
      };
    });

    exampleList.innerHTML = `
      <div class="examples-header">
        <h3>Build Types by Use Case</h3>
      </div>
      <div class="pc-container">
        ${useCaseBuilds.map((build) => `
          
          
          <div class="pc-card" data-img="${build.img}">
            <h2>${build.title}</h2>
            <p>${build.description}</p>
            <p><strong>Price Range: ${build.priceRange}</strong></p>
            <h3>Suggested Components</h3>
            ${build.parts.map((part) => `
              <div class="item">
                <span class="label">${part.label}:</span> ${part.value}
              </div>
            `).join("")}
          </div>
        `).join("")}
      </div>

      <div class="examples-header" style="margin-top: 60px;">
        <h3>Entry-Level Budget Builds</h3>
      </div>
      <div class="pc-container">
        ${PC_BUILDS.map((build) => `
          
         
          <div class="pc-card" data-img="${build.img}">
            <h2>${build.title}</h2>
            <p>${build.description}</p>
            <p><strong>Price Range: ${build.priceRange}</strong></p>
            <h3>Parts</h3>
            ${build.parts.map((part) => `
              <div class="item">
                <span class="label">${part.label}:</span> ${part.value}
                ${part.desc ? `<br>${part.desc}` : ""}
              </div>
            `).join("")}
          </div>
        `).join("")}
      </div>
    `;

  
    const cards = document.querySelectorAll(".pc-card");
    const slideImg = document.getElementById("slide-img");

    cards.forEach(card => {
      card.addEventListener("mouseenter", () => {

       
        slideImg.src = card.dataset.img;

        slideImg.style.right = "40px"; 
      });

      card.addEventListener("mouseleave", () => {
        slideImg.style.right = "-400px"; 
      });
    });
  }

  loadExamples();

  setTimeout(() => {
    const cards = document.querySelectorAll('.pc-card');
    cards.forEach((card, index) => {
      card.style.opacity = '3';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, index * 100);
    });
  }, 300);

  // Bottleneck Calculator
  const bottleneckForm = document.getElementById("bottleneckForm");
  const bottleneckResult = document.getElementById("bottleneckResult");
  const advancedToggle = document.getElementById("advancedToggle");
  const advancedOptions = document.getElementById("advancedOptions");

  // Advanced Options Toggle
  if (advancedToggle && advancedOptions) {
    advancedToggle.addEventListener("click", () => {
      advancedOptions.classList.toggle("hidden");
      advancedToggle.classList.toggle("active");
    });
  }

  if (bottleneckForm && bottleneckResult) {
    bottleneckForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const cpu = document.getElementById("cpu").value;
      const gpu = document.getElementById("gpu").value;
      const resolution = document.getElementById("resolution").value;
      const ram = document.getElementById("ram").value;
      const psu = document.getElementById("psu") ? document.getElementById("psu").value : "";
      const motherboard = document.getElementById("motherboard") ? document.getElementById("motherboard").value : "";
      const storage = document.getElementById("storage") ? document.getElementById("storage").value : "";
      const primaryUse = document.getElementById("primaryUse") ? document.getElementById("primaryUse").value : "";

      // Validate required fields
      if (!cpu || !gpu || !resolution || !ram) {
        bottleneckResult.classList.remove("hidden");
        bottleneckResult.innerHTML = `
          <h3>Bottleneck Analysis Results</h3>
          <h4 style="color: #dc3545; margin-top: 15px;">Error:</h4>
          <p style="color: #dc3545;">Please fill in all required fields (CPU, GPU, Resolution, RAM) before calculating.</p>
        `;
        return;
      }

      const ramNum = Number(ram);
      const psuNum = psu ? Number(psu) : 0;

      // Calculate component performance scores
      const cpuScore = getCPUScore(cpu);
      const gpuScore = getGPUScore(gpu);
      const resolutionMultiplier = getResolutionMultiplier(resolution);

      // Calculate bottleneck percentage
      const bottleneckData = calculateBottleneck(cpuScore, gpuScore, resolutionMultiplier);
      const bottleneckPercent = bottleneckData.percentage;
      const bottleneckType = bottleneckData.type; // 'cpu' or 'gpu'
      const cpuUsage = bottleneckData.cpuUsage;
      const gpuUsage = bottleneckData.gpuUsage;

      // Estimate FPS
      const fpsEstimate = estimateFPS(cpuScore, gpuScore, resolutionMultiplier);

      const issues = [];
      const warnings = [];
      const recommendations = [];

      // CPU-GPU Balance Analysis
      const cpuLower = cpu.toLowerCase();
      const gpuLower = gpu.toLowerCase();
      const isHighEndCPU = /i[79]|ryzen\s*[79]|i9|ryzen\s*9/i.test(cpuLower);
      const isLowEndCPU = /i3|ryzen\s*3|celeron|pentium/i.test(cpuLower);
      const isHighEndGPU = /rtx\s*40[89]0|rx\s*79[0-9]0|rtx\s*3090/i.test(gpuLower);
      const isLowEndGPU = /gtx\s*16[0-9]0|rx\s*5[0-9]0|integrated/i.test(gpuLower);

      if (bottleneckType === 'cpu' && bottleneckPercent > 20) {
        issues.push(`CPU Bottleneck: Your CPU is limiting GPU performance by ${bottleneckPercent.toFixed(1)}%`);
        recommendations.push("Consider upgrading to a more powerful CPU to unlock your GPU's full potential");
      } else if (bottleneckType === 'gpu' && bottleneckPercent > 20) {
        issues.push(`GPU Bottleneck: Your GPU is limiting system performance by ${bottleneckPercent.toFixed(1)}%`);
        recommendations.push("Consider upgrading to a more powerful GPU for better frame rates");
      }

      // Resolution Impact Analysis
      if (resolution === "4k" || resolution === "8k") {
        if (isLowEndGPU || gpuLower.includes("integrated")) {
          issues.push(`Resolution: ${resolution.toUpperCase()} requires a powerful GPU. Your current GPU may struggle.`);
        } else if (!isHighEndGPU) {
          warnings.push(`Resolution: ${resolution.toUpperCase()} is demanding. Consider a high-end GPU for optimal performance.`);
        }
      }

      // RAM Analysis
      if (ramNum < 8) {
        issues.push("RAM: Less than 8GB is insufficient for modern computing");
        recommendations.push("Upgrade to at least 8GB, preferably 16GB for gaming/content creation");
      } else if (ramNum === 8) {
        warnings.push("RAM: 8GB is the minimum for gaming, may cause stuttering");
        recommendations.push("Consider upgrading to 16GB for better performance");
      } else if (ramNum >= 16 && ramNum < 32) {
        recommendations.push("RAM: 16GB is good for most use cases");
      } else if (ramNum >= 32) {
        recommendations.push("RAM: 32GB+ is excellent for content creation and multitasking");
      }

      // PSU Analysis (optional)
      if (psuNum > 0) {
        const gpuLower = gpu ? gpu.toLowerCase() : "";
        const estimatedPower = estimateSystemPower(cpu, gpuLower);

        if (psuNum < estimatedPower) {
          issues.push(`PSU: ${psuNum}W may be insufficient. Estimated system power: ~${estimatedPower}W`);
          recommendations.push(`Consider upgrading to at least ${estimatedPower + 100}W PSU for safety margin`);
        } else if (psuNum < estimatedPower + 100) {
          warnings.push(`PSU: ${psuNum}W is adequate but has minimal headroom`);
          recommendations.push("Consider a PSU with 100-200W more headroom for future upgrades");
        } else if (psuNum > estimatedPower + 500) {
          warnings.push(`PSU: ${psuNum}W is significantly more than needed (~${estimatedPower}W)`);
        }
      }

      // Storage Analysis (optional)
      if (storage) {
        if (storage === "hdd") {
          warnings.push("Storage: HDD is slow and may bottleneck system performance");
          recommendations.push("Consider upgrading to SSD (SATA or NVMe) for significantly faster boot and load times");
        } else if (storage === "sata-ssd") {
          recommendations.push("Storage: SATA SSD is good, but NVMe would be faster");
        } else if (storage === "nvme") {
          recommendations.push("Storage: NVMe SSD provides excellent performance");
        }
      }

      // Motherboard Analysis (optional)
      if (motherboard) {
        const mbLower = motherboard.toLowerCase();
        const cpuLower = cpu ? cpu.toLowerCase() : "";
        
        // Check Intel compatibility
        if (cpuLower.includes("intel")) {
          const isLGA1700 = /z790|z690|b760|b660|h770|h670/i.test(mbLower);
          const isLGA1200 = /z590|b560|h570|h510/i.test(mbLower);
          
          if (!isLGA1700 && !isLGA1200) {
            warnings.push("Motherboard: Verify Intel CPU socket compatibility (LGA 1200/1700)");
          } else if (cpuLower.includes("i9") || cpuLower.includes("i7") || cpuLower.includes("i5-13") || cpuLower.includes("i5-12")) {
            // Modern Intel CPUs should use LGA 1700
            if (!isLGA1700) {
              warnings.push("Motherboard: Your CPU may require LGA 1700 socket (Z790/B760/Z690/B660)");
            }
          }
        } 
        // Check AMD compatibility
        else if (cpuLower.includes("ryzen")) {
          const isAM5 = /x670e|x670|b650e|b650/i.test(mbLower);
          const isAM4 = /x570|b550|b450|a520|a320/i.test(mbLower);
          
          if (!isAM5 && !isAM4) {
            warnings.push("Motherboard: Verify AMD CPU socket compatibility (AM4/AM5)");
          } else if (cpuLower.includes("ryzen 7 7") || cpuLower.includes("ryzen 9 7") || cpuLower.includes("ryzen 5 7")) {
            // Ryzen 7000 series requires AM5
            if (!isAM5) {
              warnings.push("Motherboard: Ryzen 7000 series requires AM5 socket (X670/B650)");
            }
          } else if (isAM5 && !cpuLower.includes("ryzen 7 7") && !cpuLower.includes("ryzen 9 7") && !cpuLower.includes("ryzen 5 7")) {
            warnings.push("Motherboard: AM5 socket is typically for Ryzen 7000 series. Verify CPU compatibility.");
          }
        }
      }

      // Primary Use Analysis
      if (primaryUse) {
        const ramNum = Number(ram);
        const gpuLower = gpu ? gpu.toLowerCase() : "";
        const cpuLower = cpu ? cpu.toLowerCase() : "";
        const isHighEndGPU = /rtx\s*40[89]0|rx\s*79[0-9]0|rtx\s*3090/i.test(gpuLower);
        const isMidRangeGPU = /rtx\s*30[6-7]0|rx\s*6[6-7]00|rtx\s*4060/i.test(gpuLower);
        const isLowEndGPU = /gtx\s*16[0-9]0|rx\s*5[0-9]0|integrated/i.test(gpuLower);
        const isHighEndCPU = /i[79]|ryzen\s*[79]|i9|ryzen\s*9/i.test(cpuLower);

        switch(primaryUse) {
          case "gaming":
            if (isLowEndGPU || gpuLower.includes("integrated")) {
              warnings.push("Gaming: Your GPU may struggle with modern games. Consider a dedicated gaming GPU (RTX 3060 or better)");
            }
            if (ramNum < 16) {
              recommendations.push("Gaming: 16GB RAM is recommended for modern gaming. 8GB may cause stuttering in newer titles.");
            }
            if (storage && storage === "hdd") {
              issues.push("Gaming: HDD will significantly slow down game loading times. SSD is essential for gaming.");
            }
            break;

          case "school":
            if (isHighEndGPU && !isHighEndCPU) {
              warnings.push("School: Your GPU is more powerful than needed for school work. A mid-range GPU would be sufficient.");
            }
            if (ramNum > 32) {
              recommendations.push("School: 32GB+ RAM is more than needed for school work. 8-16GB is typically sufficient.");
            }
            break;

          case "general":
            if (isHighEndGPU) {
              recommendations.push("General Use: Your GPU is more powerful than needed for general use. A mid-range or integrated GPU would suffice.");
            }
            if (ramNum >= 32) {
              recommendations.push("General Use: 32GB+ RAM is more than needed for general use. 8-16GB is typically sufficient.");
            }
            break;

          case "programming":
            if (ramNum < 16) {
              warnings.push("Programming: 16GB+ RAM is recommended for programming, especially with IDEs and multiple applications.");
            }
            if (isLowEndCPU) {
              warnings.push("Programming: A mid-range or high-end CPU (i5/i7 or Ryzen 5/7) is recommended for faster compilation and multitasking.");
            }
            if (storage === "hdd") {
              warnings.push("Programming: SSD is highly recommended for programming to speed up compilation and file operations.");
            }
            break;

          case "video-editing":
            if (ramNum < 32) {
              warnings.push("Video Editing: 32GB+ RAM is recommended for smooth video editing, especially with 4K footage.");
            }
            if (isLowEndCPU) {
              issues.push("Video Editing: A high-end CPU (i7/i9 or Ryzen 7/9) is essential for efficient video rendering.");
            }
            if (isLowEndGPU || gpuLower.includes("integrated")) {
              warnings.push("Video Editing: A dedicated GPU with hardware acceleration (RTX 3060 or better) significantly speeds up video rendering.");
            }
            if (storage && storage === "hdd") {
              issues.push("Video Editing: SSD (preferably NVMe) is essential for video editing. HDD will severely bottleneck your workflow.");
            }
            break;

          case "gaming-streaming":
            if (ramNum < 16) {
              issues.push("Gaming + Streaming: 16GB+ RAM is essential for gaming while streaming. 8GB will cause performance issues.");
            }
            if (isLowEndCPU) {
              issues.push("Gaming + Streaming: A mid-range to high-end CPU (i5/i7 or Ryzen 5/7) is required for smooth streaming while gaming.");
            }
            if (isLowEndGPU || gpuLower.includes("integrated")) {
              issues.push("Gaming + Streaming: A dedicated GPU (RTX 3060 or better) is essential for gaming and encoding streams simultaneously.");
            }
            if (storage && storage === "hdd") {
              issues.push("Gaming + Streaming: SSD is essential for fast game loading and smooth streaming performance.");
            }
            recommendations.push("Gaming + Streaming: Consider using GPU encoding (NVENC) for better performance when streaming.");
            break;
        }
      }

      // Determine bottleneck status
      let bottleneckStatus = "";
      let bottleneckColor = "";
      if (bottleneckPercent <= 10) {
        bottleneckStatus = "Excellent balance, optimal performance";
        bottleneckColor = "#28a745";
      } else if (bottleneckPercent <= 20) {
        bottleneckStatus = "Good balance, minor bottleneck";
        bottleneckColor = "#ffc107";
      } else if (bottleneckPercent <= 30) {
        bottleneckStatus = "Noticeable bottleneck, upgrade recommended";
        bottleneckColor = "#ff9800";
      } else {
        bottleneckStatus = "Significant bottleneck, upgrade needed";
        bottleneckColor = "#dc3545";
      }

      // Generate Result
      let resultHTML = `
        <div class="bottleneck-result-header">
          <h3>Bottleneck Analysis Results</h3>
          ${primaryUse ? `<p style="color: #666; margin-bottom: 10px;"><strong>Primary Use:</strong> ${getUseCaseName(primaryUse)}</p>` : ''}
        </div>

        <div class="bottleneck-percentage" style="text-align: center; margin: 25px 0; padding: 20px; background: #f8f8f8; border-radius: 8px;">
          <div style="font-size: 3rem; font-weight: 700; color: ${bottleneckColor}; margin-bottom: 10px;">
            ${bottleneckPercent.toFixed(1)}%
          </div>
          <div style="font-size: 1.1rem; color: ${bottleneckColor}; font-weight: 600; margin-bottom: 5px;">
            ${bottleneckType.toUpperCase()} Bottleneck
          </div>
          <div style="color: #666; font-size: 0.95rem;">
            ${bottleneckStatus}
          </div>
        </div>

        <div class="usage-indicators" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 20px 0;">
          <div style="padding: 15px; background: #f8f8f8; border-radius: 8px; border-left: 4px solid #2196F3;">
            <div style="font-weight: 600; color: #333; margin-bottom: 8px;">CPU Usage</div>
            <div style="font-size: 1.8rem; font-weight: 700; color: #2196F3;">${cpuUsage}%</div>
            <div style="width: 100%; height: 8px; background: #e0e0e0; border-radius: 4px; margin-top: 8px; overflow: hidden;">
              <div style="width: ${cpuUsage}%; height: 100%; background: #2196F3; transition: width 0.3s;"></div>
            </div>
          </div>
          <div style="padding: 15px; background: #f8f8f8; border-radius: 8px; border-left: 4px solid #ff5722;">
            <div style="font-weight: 600; color: #333; margin-bottom: 8px;">GPU Usage</div>
            <div style="font-size: 1.8rem; font-weight: 700; color: #ff5722;">${gpuUsage}%</div>
            <div style="width: 100%; height: 8px; background: #e0e0e0; border-radius: 4px; margin-top: 8px; overflow: hidden;">
              <div style="width: ${gpuUsage}%; height: 100%; background: #ff5722; transition: width 0.3s;"></div>
            </div>
          </div>
        </div>

        <div class="fps-estimate" style="padding: 15px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 8px; margin: 20px 0; text-align: center;">
          <div style="font-size: 0.9rem; opacity: 0.9; margin-bottom: 5px;">Expected FPS Range</div>
          <div style="font-size: 2rem; font-weight: 700;">${fpsEstimate.min} - ${fpsEstimate.max} FPS</div>
          <div style="font-size: 0.85rem; opacity: 0.8; margin-top: 5px;">at ${resolution.toUpperCase()}</div>
        </div>

        <div class="system-config" style="margin: 20px 0; padding: 15px; background: #f8f8f8; border-radius: 8px;">
          <h4 style="color: #333; margin-bottom: 12px; font-size: 1.1rem;">⚙️ System Configuration</h4>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 0.9rem;">
            <div><strong>CPU:</strong> ${cpu}</div>
            <div><strong>GPU:</strong> ${gpu}</div>
            <div><strong>RAM:</strong> ${ram}GB</div>
            <div><strong>Resolution:</strong> ${resolution.toUpperCase()}</div>
            ${storage ? `<div><strong>Storage:</strong> ${storage.toUpperCase()}</div>` : ''}
            ${psu ? `<div><strong>PSU:</strong> ${psu}W</div>` : ''}
          </div>
        </div>
      `;

      if (issues.length > 0 || warnings.length > 0 || recommendations.length > 0) {
        resultHTML += '<div class="detailed-analysis" style="margin-top: 25px;">';
        resultHTML += '<h4 style="color: #333; margin-bottom: 15px; font-size: 1.1rem;">🔍 Detailed Bottleneck Analysis</h4>';

        if (issues.length > 0) {
          resultHTML += '<div style="margin-bottom: 15px;"><h5 style="color: #dc3545; margin-bottom: 8px; font-size: 1rem;">Critical Issues:</h5><ul style="margin-left: 20px;">';
          issues.forEach(issue => {
            resultHTML += `<li style="color: #dc3545; margin-bottom: 5px;">${issue}</li>`;
          });
          resultHTML += '</ul></div>';
        }

        if (warnings.length > 0) {
          resultHTML += '<div style="margin-bottom: 15px;"><h5 style="color: #ff9800; margin-bottom: 8px; font-size: 1rem;">Warnings:</h5><ul style="margin-left: 20px;">';
          warnings.forEach(warning => {
            resultHTML += `<li style="color: #ff9800; margin-bottom: 5px;">${warning}</li>`;
          });
          resultHTML += '</ul></div>';
        }

        if (recommendations.length > 0) {
          resultHTML += '<div style="margin-bottom: 15px;"><h5 style="color: #2196F3; margin-bottom: 8px; font-size: 1rem;">Recommendations:</h5><ul style="margin-left: 20px;">';
          recommendations.forEach(rec => {
            resultHTML += `<li style="color: #2196F3; margin-bottom: 5px;">${rec}</li>`;
          });
          resultHTML += '</ul></div>';
        }

        resultHTML += '</div>';
      }

      // Add additional analysis based on bottleneck type
      if (bottleneckType === 'cpu') {
        resultHTML += `
          <div style="margin-top: 20px; padding: 15px; background: #fff3cd; border-left: 4px solid #ffc107; border-radius: 5px;">
            <strong>CPU Bottleneck Detected:</strong> Your CPU is limiting your GPU's performance. Consider upgrading to a more powerful CPU to unlock your GPU's full potential.
          </div>
        `;
      } else if (bottleneckType === 'gpu') {
        resultHTML += `
          <div style="margin-top: 20px; padding: 15px; background: #fff3cd; border-left: 4px solid #ffc107; border-radius: 5px;">
            <strong>GPU Bottleneck Detected:</strong> Your GPU is limiting your system's performance. Consider upgrading to a more powerful GPU for better frame rates.
          </div>
        `;
      }

      bottleneckResult.classList.remove("hidden");
      bottleneckResult.innerHTML = resultHTML;
    });
  }

  // Helper function to get CPU performance score
  function getCPUScore(cpu) {
    const cpuLower = cpu.toLowerCase();
    if (/i9-13900|ryzen\s*9\s*7950/i.test(cpuLower)) return 100;
    if (/i9-12900|ryzen\s*9\s*7900|ryzen\s*9\s*5900/i.test(cpuLower)) return 95;
    if (/i7-13700|ryzen\s*7\s*7800|ryzen\s*7\s*7700/i.test(cpuLower)) return 90;
    if (/i7-12700|ryzen\s*7\s*5800|ryzen\s*7\s*5700/i.test(cpuLower)) return 85;
    if (/i7-11700/i.test(cpuLower)) return 80;
    if (/i5-13600|ryzen\s*5\s*7600/i.test(cpuLower)) return 75;
    if (/i5-12600|ryzen\s*5\s*5600/i.test(cpuLower)) return 70;
    if (/i5-12400|i5-11600/i.test(cpuLower)) return 65;
    if (/i3-12100|ryzen\s*3\s*3200/i.test(cpuLower)) return 50;
    if (/i3-10100/i.test(cpuLower)) return 45;
    // Default fallback
    if (/i9|ryzen\s*9/i.test(cpuLower)) return 95;
    if (/i7|ryzen\s*7/i.test(cpuLower)) return 85;
    if (/i5|ryzen\s*5/i.test(cpuLower)) return 70;
    if (/i3|ryzen\s*3/i.test(cpuLower)) return 50;
    return 60;
  }

  // Helper function to get GPU performance score
  function getGPUScore(gpu) {
    const gpuLower = gpu.toLowerCase();
    if (/rtx\s*4090|rx\s*7900\s*xtx/i.test(gpuLower)) return 100;
    if (/rtx\s*4080|rx\s*7900\s*xt/i.test(gpuLower)) return 95;
    if (/rtx\s*4070|rx\s*7800/i.test(gpuLower)) return 88;
    if (/rtx\s*4060|rx\s*7700/i.test(gpuLower)) return 75;
    if (/rtx\s*3090|rx\s*6900/i.test(gpuLower)) return 92;
    if (/rtx\s*3080|rx\s*6800/i.test(gpuLower)) return 85;
    if (/rtx\s*3070|rx\s*6700/i.test(gpuLower)) return 78;
    if (/rtx\s*3060|rx\s*6600/i.test(gpuLower)) return 70;
    if (/rtx\s*3050|rx\s*6500/i.test(gpuLower)) return 55;
    if (/gtx\s*1660/i.test(gpuLower)) return 50;
    if (/gtx\s*1650|rx\s*570/i.test(gpuLower)) return 40;
    if (/integrated/i.test(gpuLower)) return 15;
    return 50;
  }

  // Helper function to get resolution multiplier
  function getResolutionMultiplier(resolution) {
    const res = resolution.toLowerCase();
    if (res === "720p") return 0.5;
    if (res === "1080p") return 1.0;
    if (res === "1440p") return 1.8;
    if (res === "4k") return 3.5;
    if (res === "8k") return 7.0;
    return 1.0;
  }

  // Calculate bottleneck percentage and usage
  function calculateBottleneck(cpuScore, gpuScore, resolutionMultiplier) {
    // Adjust GPU score based on resolution (higher resolution = more GPU load)
    const adjustedGPUScore = gpuScore / resolutionMultiplier;
    
    // Calculate the difference
    const diff = Math.abs(cpuScore - adjustedGPUScore);
    const avg = (cpuScore + adjustedGPUScore) / 2;
    
    // Calculate bottleneck percentage
    const bottleneckPercent = avg > 0 ? (diff / avg) * 100 : 0;
    
    // Determine which component is the bottleneck
    let bottleneckType = 'balanced';
    let cpuUsage = 50;
    let gpuUsage = 50;
    
    if (cpuScore < adjustedGPUScore) {
      // CPU bottleneck
      bottleneckType = 'cpu';
      cpuUsage = Math.min(100, 95 + (bottleneckPercent / 2));
      gpuUsage = Math.max(30, 100 - (bottleneckPercent * 1.5));
    } else if (adjustedGPUScore < cpuScore) {
      // GPU bottleneck
      bottleneckType = 'gpu';
      gpuUsage = Math.min(100, 95 + (bottleneckPercent / 2));
      cpuUsage = Math.max(30, 100 - (bottleneckPercent * 1.5));
    } else {
      // Balanced
      cpuUsage = 70 + (Math.random() * 20);
      gpuUsage = 70 + (Math.random() * 20);
    }
    
    return {
      percentage: Math.min(100, bottleneckPercent),
      type: bottleneckType,
      cpuUsage: Math.round(cpuUsage),
      gpuUsage: Math.round(gpuUsage)
    };
  }

  // Estimate FPS based on components and resolution
  function estimateFPS(cpuScore, gpuScore, resolutionMultiplier) {
    // Base FPS calculation
    const baseFPS = (cpuScore + gpuScore) / 2;
    
    // Adjust for resolution
    const adjustedFPS = baseFPS / resolutionMultiplier;
    
    // Calculate min and max FPS (with some variance)
    const minFPS = Math.max(15, Math.round(adjustedFPS * 0.7));
    const maxFPS = Math.min(240, Math.round(adjustedFPS * 1.3));
    
    return { min: minFPS, max: maxFPS };
  }

  // Get use case name
  function getUseCaseName(useCase) {
    const useCaseNames = {
      "gaming": "Gaming",
      "school": "School",
      "general": "General Use",
      "programming": "Programming",
      "video-editing": "Video Editing",
      "gaming-streaming": "Gaming + Streaming"
    };
    return useCaseNames[useCase] || useCase;
  }

  function estimateSystemPower(cpu, gpu) {
    let power = 100; // Base system power (motherboard, RAM, storage, etc.)

    // CPU power estimation
    if (cpu) {
      const cpuLower = cpu.toLowerCase();
      if (/i9|ryzen\s*9/i.test(cpuLower)) power += 150;
      else if (/i7|ryzen\s*7/i.test(cpuLower)) power += 120;
      else if (/i5|ryzen\s*5/i.test(cpuLower)) power += 80;
      else if (/i3|ryzen\s*3/i.test(cpuLower)) power += 50;
      else power += 70; // Default
    }

    // GPU power estimation
    if (gpu) {
      if (/rtx\s*4090|rx\s*7900/i.test(gpu)) power += 450;
      else if (/rtx\s*4080|rx\s*7800/i.test(gpu)) power += 320;
      else if (/rtx\s*4070|rx\s*7700/i.test(gpu)) power += 220;
      else if (/rtx\s*4060|rx\s*7600/i.test(gpu)) power += 115;
      else if (/rtx\s*3090|rx\s*6900/i.test(gpu)) power += 350;
      else if (/rtx\s*3080|rx\s*6800/i.test(gpu)) power += 320;
      else if (/rtx\s*3070|rx\s*6700/i.test(gpu)) power += 220;
      else if (/rtx\s*3060|rx\s*6600/i.test(gpu)) power += 170;
      else if (/rtx\s*3050|rx\s*6500/i.test(gpu)) power += 130;
      else if (/gtx\s*1660|rx\s*5600/i.test(gpu)) power += 120;
      else if (/gtx\s*1650|rx\s*5500/i.test(gpu)) power += 75;
      else if (/integrated/i.test(gpu)) power += 0;
      else power += 150; // Default for unknown GPU
    }

    return Math.ceil(power);
  }

});
