// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "Projects",
          description: "A showcase of my research projects and technical work. 🔬",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repositories",
          title: "Repositories",
          description: "Code for my course and research projects on GitHub.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "My curriculum vitae.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-gallery",
          title: "Gallery",
          description: "My photo collection",
          section: "Navigation",
          handler: () => {
            window.location.href = "/gallery/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
      
        title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
      section: "Posts",
      handler: () => {
        
          window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
        
      },
    },{id: "post-displaying-external-posts-on-your-al-folio-blog",
      
        title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
        
      },
    },{id: "projects-hook-amp-hair-structure-3d-printing-based-on-path-control",
          title: 'Hook&amp;amp;Hair Structure 3D-Printing based on Path Control',
          description: "Designed and implemented 3D-printed hook structures with path control optimization for various surface attachments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3d_printing/";
            },},{id: "projects-5-gb-s-wireline-transmitter-with-low-jitter-pll",
          title: '5 Gb/s Wireline Transmitter with Low-Jitter PLL',
          description: "High-speed transmitter in 180nm CMOS featuring a 2.5 GHz LC-VCO and hybrid divider architecture.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/PLL/";
            },},{id: "projects-cuda-optimized-cnn",
          title: 'CUDA Optimized CNN',
          description: "Implemented and optimized convolutional neural networks using CUDA for high-performance computing",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cuda_conv/";
            },},{id: "projects-high-precision-fully-differential-folded-cascode-op-amp",
          title: 'High-Precision Fully-Differential Folded-Cascode Op-Amp',
          description: "Low-power analog amplifier design in 180nm CMOS with continuous-time CMFB.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ece215a/";
            },},{id: "projects-hardware-realization-of-a-mash-111-delta-sigma-modulator",
          title: 'Hardware Realization of a MASH-111 Delta-Sigma Modulator',
          description: "High-speed digital Delta-Sigma modulator design in TSMC 16nm FinFET technology.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ece216/";
            },},{id: "projects-neural-speech-decoding-brain-to-text-system",
          title: 'Neural Speech Decoding:Brain-to-Text System',
          description: "Real-time phoneme prediction from intracranial neural signals achieving 19.59% PER using optimized LSTM architectures.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ece243/";
            },},{id: "projects-over-the-air-computation-based-federated-learning",
          title: 'Over-the-Air-Computation Based Federated Learning',
          description: "Established and simulated Over-the-Air computation based federated learning model using MATLAB/Simulink",
          section: "Projects",handler: () => {
              window.location.href = "/projects/federated_learning/";
            },},{id: "projects-fpga-multiplayer-game",
          title: 'FPGA Multiplayer Game',
          description: "Implemented a multiplayer action game &#39;Crazy Arcade&#39; on FPGA using SystemVerilog",
          section: "Projects",handler: () => {
              window.location.href = "/projects/fpga_game/";
            },},{id: "projects-2048-game-assistant",
          title: '2048 Game Assistant',
          description: "Developed an Android app that analyzes live 2048 game state and suggests optimal moves",
          section: "Projects",handler: () => {
              window.location.href = "/projects/game_2048_assistant/";
            },},{id: "projects-12-v-1-v-100-a-point-of-load-converter-3-phase-interleaved-gan-buck",
          title: '12 V → 1 V, 100 A Point-of-Load Converter (3-Phase Interleaved GaN Buck)...',
          description: "3-phase interleaved synchronous GaN buck at 1.5 MHz per phase. 86.4% efficient at 100 A, $20.82 BOM, 334 W/cm³ passives, with closed-loop control for fast load steps.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/gan_pol_buck/";
            },},{id: "projects-end-to-end-design-fabrication-amp-launch-of-an-l1-high-power-rocket",
          title: 'End-to-End Design, Fabrication &amp;amp; Launch of an L1 High-Power Rocket',
          description: "Designed, simulated, built and flew my own Level 1 high-power rocket with the Illinois Space Society at UIUC, from CAD and flight simulation to a successful launch and intact recovery.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/l1_rocket/";
            },},{id: "projects-simulating-neuron-circuit-design",
          title: 'Simulating Neuron Circuit Design',
          description: "Designed and simulated a circuit to model signal transmission along three neurons",
          section: "Projects",handler: () => {
              window.location.href = "/projects/neuron_circuit/";
            },},{id: "projects-iot-private-chatbot",
          title: 'IoT Private Chatbot',
          description: "Developed a Raspberry Pi based IoT system as a private chatbot with face and speaker recognition",
          section: "Projects",handler: () => {
              window.location.href = "/projects/raspberry_pi_chatbot/";
            },},{id: "projects-rram-based-multimodal-bci",
          title: 'RRAM-based Multimodal BCI',
          description: "Developed heterogeneous processing system for multimodal brain-computer interfaces using RRAM technology",
          section: "Projects",handler: () => {
              window.location.href = "/projects/rram_bci/";
            },},{id: "projects-four-axis-vacuum-stage-for-advanced-nano-manufacturing",
          title: 'Four‑Axis Vacuum Stage for Advanced Nano‑Manufacturing',
          description: "A four‑degree‑of‑freedom robotic vacuum stage for uniform 3D nanocoating of irregular objects, designed to operate inside a magnetron sputtering chamber with high precision and reliability.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/senior_design/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%68%6F%6E%67%68%75%69%32%35@%67.%75%63%6C%61.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Yonghonghui", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/yanghonghui-chen-065b442a2", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
