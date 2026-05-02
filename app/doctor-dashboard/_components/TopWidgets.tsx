"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

type CircleCardProps = {
  percent: number;
  color: string;
  title: string;
  value: string;
  subtitle: string;
  image: string;
  border?: boolean;
};

function CircleCard({
  percent,
  color,
  title,
  value,
  subtitle,
  image,
  border = false,
}: CircleCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [start, setStart] = useState(false);

  // trigger animation on scroll into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const radius = 70;
  const stroke = 10;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  const progress = start ? percent : 0;
  const strokeDashoffset =
    circumference - (progress / 100) * circumference;

  return (
    <div
      className={`dash-widget ${
        border ? "dct-border-rht" : ""
      }`}
    >
      <div className="circle-bar" ref={ref}>
        <div
          style={{
            width: 150,
            height: 150,
            position: "relative",
          }}
        >
          <svg
            height="150"
            width="150"
            viewBox="0 0 150 150"
          >
            {/* background ring */}
            <circle
              stroke="#ececec"
              fill="transparent"
              strokeWidth={stroke}
              r={normalizedRadius}
              cx="75"
              cy="75"
            />

            {/* animated ring */}
            <circle
              stroke={color}
              fill="transparent"
              strokeWidth={stroke}
              strokeLinecap="round"
              r={normalizedRadius}
              cx="75"
              cy="75"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{
                transition:
                  "stroke-dashoffset 1.6s ease",
                transform: "rotate(-90deg)",
                transformOrigin: "50% 50%",
              }}
            />
          </svg>

          {/* center image */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Image
              src={image}
              alt={title}
              width={36}
              height={36}
            />
          </div>
        </div>
      </div>

      <div className="dash-widget-info">
        <h6>{title}</h6>
        <h3>{value}</h3>
        <p className="text-muted">{subtitle}</p>
      </div>
    </div>
  );
}

export default function TopWidgets() {
  return (
    <div className="row">
      <div className="col-md-12">
        <div className="card dash-card">
          <div className="card-body">
            <div className="row">
              {/* Widget 1 */}
              <div className="col-md-12 col-lg-4">
                <CircleCard
                  percent={75}
                  color="#da3f81"
                  title="Total Patient"
                  value="1500"
                  subtitle="Till Today"
                  image="/assets/img/icon-01.png"
                  border
                />
              </div>

              {/* Widget 2 */}
              <div className="col-md-12 col-lg-4">
                <CircleCard
                  percent={65}
                  color="#68dda9"
                  title="Today Patient"
                  value="160"
                  subtitle="06, Nov 2019"
                  image="/assets/img/icon-02.png"
                  border
                />
              </div>

              {/* Widget 3 */}
              <div className="col-md-12 col-lg-4">
                <CircleCard
                  percent={50}
                  color="#1b5a90"
                  title="Appointments"
                  value="85"
                  subtitle="06, Apr 2019"
                  image="/assets/img/icon-03.png"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}