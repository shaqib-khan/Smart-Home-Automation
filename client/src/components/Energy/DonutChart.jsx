// Tremor DonutChart [v1.0.0] - React Component

import React, { useState, useRef, forwardRef } from "react";
import { useApp } from "../../context/AppContext";
import { P } from "../../utils/palette";
import {
  Pie,
  PieChart as ReChartsDonutChart,
  ResponsiveContainer,
  Sector,
  Tooltip,
} from "recharts";

import {
  AvailableChartColors,
  constructCategoryColors,
  getColorClassName,
  cx,
} from "../../utils/chartUtils";

const sumNumericArray = (arr) => arr.reduce((sum, num) => sum + num, 0);

const parseData = (data = [], categoryColors, category) =>
  data.map((dataPoint) => ({
    ...dataPoint,
    color: categoryColors.get(dataPoint[category]) || AvailableChartColors[0],
    className: getColorClassName(
      categoryColors.get(dataPoint[category]) || AvailableChartColors[0],
      "fill"
    ),
  }));

const calculateDefaultLabel = (data = [], valueKey) =>
  sumNumericArray(data.map((dataPoint) => Number(dataPoint[valueKey]) || 0));

const parseLabelInput = (labelInput, valueFormatter, data, valueKey) =>
  labelInput || valueFormatter(calculateDefaultLabel(data, valueKey));

//#region Tooltip

const ChartTooltip = ({ active, payload, valueFormatter, isLight }) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl p-3 text-xs shadow-2xl backdrop-blur-md" style={{
        background: isLight ? 'rgba(255, 255, 255, 0.98)' : 'rgba(30, 48, 38, 0.96)',
        border: isLight ? '1px solid rgba(0, 0, 0, 0.55)' : '1px solid rgba(0, 0, 0, 0.25)',
        color: isLight ? P.textPrimary : P.darkTextPrimary,
      }}>
        <div className="space-y-1.5">
          {payload.map(({ value, category, color }, index) => (
            <div
              key={`id-${index}`}
              className="flex items-center justify-between space-x-6"
            >
              <div className="flex items-center space-x-2">
                <span
                  aria-hidden="true"
                  className={cx(
                    "size-2 shrink-0 rounded-full",
                    getColorClassName(color, "bg")
                  )}
                />
                <p className="text-right whitespace-nowrap" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>
                  {category}
                </p>
              </div>
              <p className="text-right font-extrabold tabular-nums" style={{ color: isLight ? P.oliveDark : P.sage }}>
                {valueFormatter ? valueFormatter(value) : value}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const renderInactiveShape = (props) => {
  const { cx: cxCoord, cy: cyCoord, innerRadius, outerRadius, startAngle, endAngle, className } =
    props;

  return (
    <Sector
      cx={cxCoord}
      cy={cyCoord}
      innerRadius={innerRadius}
      outerRadius={outerRadius}
      startAngle={startAngle}
      endAngle={endAngle}
      className={className}
      fill=""
      opacity={0.3}
      style={{ outline: "none" }}
    />
  );
};

export const DonutChart = forwardRef(
  (
    {
      data = [],
      value,
      category,
      colors = AvailableChartColors,
      variant = "donut",
      valueFormatter = (val) => val.toString(),
      label,
      showLabel = false,
      showTooltip = true,
      onValueChange,
      tooltipCallback,
      customTooltip: CustomTooltip,
      className,
      ...other
    },
    forwardedRef
  ) => {
    const { theme } = useApp ? useApp() : { theme: 'light' };
    const isLight = theme === 'light';
    const [activeIndex, setActiveIndex] = useState(undefined);
    const isDonut = variant === "donut";
    const parsedLabelInput = parseLabelInput(label, valueFormatter, data, value);

    const categories = Array.from(new Set(data.map((item) => item[category])));
    const categoryColors = constructCategoryColors(categories, colors);

    const prevActiveRef = useRef(undefined);
    const prevCategoryRef = useRef(undefined);

    const handleShapeClick = (dataItem, index, event) => {
      event.stopPropagation();
      if (!onValueChange) return;

      if (activeIndex === index) {
        setActiveIndex(undefined);
        onValueChange(null);
      } else {
        setActiveIndex(index);
        onValueChange({
          eventType: "sector",
          categoryClicked: dataItem.payload[category],
          ...dataItem.payload,
        });
      }
    };

    return (
      <div
        ref={forwardedRef}
        className={cx("h-48 w-48 relative flex items-center justify-center", className)}
        {...other}
      >
        <ResponsiveContainer width="100%" height="100%">
          <ReChartsDonutChart
            onClick={
              onValueChange && activeIndex !== undefined
                ? () => {
                    setActiveIndex(undefined);
                    onValueChange(null);
                  }
                : undefined
            }
            margin={{ top: 0, left: 0, right: 0, bottom: 0 }}
          >
            {showLabel && isDonut && (
              <text
                className="font-extrabold text-sm"
                style={{ fill: isLight ? P.textPrimary : P.darkTextPrimary }}
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                {parsedLabelInput}
              </text>
            )}
            <Pie
              className={cx(
                isLight ? "stroke-[#FFFFFF]" : "stroke-[#000000]",
                "[&_.recharts-pie-sector]:outline-none",
                onValueChange ? "cursor-pointer" : "cursor-default"
              )}
              data={parseData(data, categoryColors, category)}
              cx="50%"
              cy="50%"
              startAngle={90}
              endAngle={-270}
              innerRadius={isDonut ? "70%" : "0%"}
              outerRadius="95%"
              stroke=""
              strokeLinejoin="round"
              dataKey={value}
              nameKey={category}
              isAnimationActive={false}
              onClick={handleShapeClick}
              activeIndex={activeIndex}
              inactiveShape={renderInactiveShape}
              style={{ outline: "none" }}
            />
            {showTooltip && (
              <Tooltip
                wrapperStyle={{ outline: "none" }}
                isAnimationActive={false}
                content={({ active, payload }) => {
                  const cleanPayload = payload
                    ? payload.map((item) => ({
                        category: item.payload[category],
                        value: item.value,
                        color: categoryColors.get(item.payload[category]),
                      }))
                    : [];

                  const payloadCategory = cleanPayload[0]?.category;

                  if (
                    tooltipCallback &&
                    (active !== prevActiveRef.current ||
                      payloadCategory !== prevCategoryRef.current)
                  ) {
                    tooltipCallback({
                      active,
                      payload: cleanPayload,
                    });
                    prevActiveRef.current = active;
                    prevCategoryRef.current = payloadCategory;
                  }

                  return showTooltip && active ? (
                    CustomTooltip ? (
                      <CustomTooltip active={active} payload={cleanPayload} />
                    ) : (
                      <ChartTooltip
                        active={active}
                        payload={cleanPayload}
                        valueFormatter={valueFormatter}
                        isLight={isLight}
                      />
                    )
                  ) : null;
                }}
              />
            )}
          </ReChartsDonutChart>
        </ResponsiveContainer>
      </div>
    );
  }
);

DonutChart.displayName = "DonutChart";
