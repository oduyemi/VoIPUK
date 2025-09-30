"use client";
import React from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";

const World = dynamic(() => import("../../ui/globe").then((m) => m.World), {
  ssr: false,
  loading: () => <LoadingFallback />,
});

function LoadingFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-20 w-20 animate-spin rounded-full border-b-2 border-t-2 border-gray-900 dark:border-white"></div>
    </div>
  );
}

function ErrorFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <p className="text-sm text-red-600">Globe visualization unavailable</p>
    </div>
  );
}

export default function PlatformFeaturesSection() {
  const [hasError, setHasError] = React.useState(false);
  const { resolvedTheme } = useTheme();

  const colors = React.useMemo(
    () => [
      resolvedTheme === "dark" ? "#E65D0F" : "#010156",
      resolvedTheme === "dark" ? "#010156" : "#E65D0F",
      "#E09D68",
    ],
    [resolvedTheme],
  );

  const sampleArcs = React.useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      order: i,
      startLat: Math.random() * 180 - 90,
      startLng: Math.random() * 360 - 180,
      endLat: Math.random() * 180 - 90,
      endLng: Math.random() * 360 - 180,
      arcAlt: 0.3,
      color: colors[i % colors.length],
    }));
  }, [colors]);

  const globeConfig = React.useMemo(() => ({
    pointSize: 2,
    globeColor: resolvedTheme === "dark" ? "#E65D0F" : "#010156",
    showAtmosphere: true,
    atmosphereColor: "#FFFFFF",
    atmosphereAltitude: 0.1,
    emissive: resolvedTheme === "dark" ? "#E65D0F" : "#010156",
    emissiveIntensity: 0.1,
    shininess: 1,
    polygonColor: "rgba(255,255,255,0.8)",
    ambientLight: "#38bdf8",
    directionalLeftLight: "#ffffff",
    directionalTopLight: "#ffffff",
    pointLight: "#ffffff",
    arcTime: 1000,
    arcLength: 0.9,
    rings: 1,
    maxRings: 3,
    initialPosition: { lat: 0, lng: 0 },
    autoRotate: true,
    autoRotateSpeed: 0.15,
    enableZoom: false,
    enablePanning: false,
    enableRotate: false,
    wireframe: true,
    hexPolygonsData: [],
    hexPolygonResolution: 3,
    hexPolygonMargin: 0.7,
    hexPolygonColor: () => "rgba(255,255,255,0.7)",
  }), [resolvedTheme]);

  return (
        <section className="relative py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 gap-16 lg:grid-cols-2"
        >
          {/* Left Column: Text + Globe */}
          <motion.div variants={itemVariants} className="flex flex-col gap-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#E65D0f] dark:text-white">
                Everything you need to
              </p>
              <motion.h2
                className="leading-wider text-4xl font-bold tracking-normal text-primary dark:text-secondary"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                Get Connected
                <br />
                Feel Connected
              </motion.h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Our comprehensive VoIP solution combines advanced features with
                user-friendly design, providing everything you need for seamless
                business communication.
              </p>
            </div>

            <div className="relative h-[300px] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-muted/40 to-transparent p-2 shadow-xs ring-1 ring-muted-foreground/10 backdrop-blur sm:h-[500px]">
              {!hasError ? (
                <ErrorBoundary onError={() => setHasError(true)}>
                  <World
                    key={resolvedTheme}
                    data={sampleArcs}
                    globeConfig={globeConfig}
                  />
                </ErrorBoundary>
              ) : (
                <ErrorFallback />
              )}
            </div>
          </motion.div>

          {/* Right Column: Features */}
          <motion.dl
            variants={containerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10"
          >
            {features.map((feature, i) => (
              <motion.div
                key={feature.name}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-xl bg-muted p-5 transition-all hover:bg-muted/70 hover:shadow-xs"
              >
                <dt className="flex items-center text-lg font-semibold text-foreground">
                  <Check className="mr-2 h-5 w-5 text-primary dark:text-accent" />
                  {feature.name}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground group-hover:text-foreground">
                  {feature.description}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </motion.div>
      </div>
    </section>
  );
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.hasError ? <ErrorFallback /> : this.props.children;
  }
}

const features = [
  { name: "Advanced Call Management", description: "Comprehensive call routing, queuing, and handling features for enterprise needs." },
  { name: "HD Voice Quality", description: "Crystal clear audio with advanced codecs and quality of service optimization." },
  { name: "Multi-Device Support", description: "Seamlessly switch between desk phones, softphones, and mobile devices." },
  { name: "Real-time Analytics", description: "Detailed call metrics, usage patterns, and performance analytics." },
  { name: "Security & Encryption", description: "Enterprise-grade security with TLS/SRTP encryption for all communications." },
  { name: "Auto-Provisioning", description: "Zero-touch device provisioning and automatic configuration updates." },
  { name: "CRM Integration", description: "Native integration with popular CRM platforms for enhanced workflow." },
  { name: "Scalable Architecture", description: "Easily scale your VoIP system as your business grows and evolves." },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};
