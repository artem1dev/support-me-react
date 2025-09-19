'use client';

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { data } from './data-pie';

const TeamDistributionChart = () => {
  return (
    <ResponsiveContainer height={150} width="100%">
      <PieChart>
        <Tooltip wrapperClassName="dark:!bg-black rounded-md dark:border-border !text-sm" labelClassName="font-bold" />
        <Pie data={data} dataKey="value" nameKey="name">
          {data.map((dataItem, i) => (
            <Cell key={i} fill={dataItem.color} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
};

export default TeamDistributionChart;
