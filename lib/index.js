import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "厨房收纳";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "kitchen_org",
    description: "厨房收纳：按参数返回家庭收纳方案。",
    parameters: {"area":{"type":"string","description":"厨房类型（小厨房/标准厨房/大厨房/开放式），默认小厨房"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const area = a.area || "小厨房";
  const rows = {
    "小厨房": { plan: ["墙面挂杆（锅铲/漏勺上墙）", "门后收纳架", "分层置物架（榨干垂直空间）"], tip: "小厨房思路：能上墙不上台面" },
    "标准厨房": { plan: ["吊柜+地柜分区", "调料拉篮", "碗碟沥水架", "转角转盘"], tip: "标准厨房按动线布置：洗-切-炒" },
    "大厨房": { plan: ["岛台收纳", "嵌入式电器柜", "食材储藏室/高柜"], tip: "大厨房可做分区工作站" },
    "开放式": { plan: ["隐藏式收纳（柜门遮挡）", "统一容器（视觉整洁）", "置物架做展示"], tip: "开放厨房收纳=美观+隐藏" },
  };
  const r = rows[area] || rows["小厨房"];
  return { output: { area, plan: r.plan, tip: r.tip, note: "厨房收纳三原则：按动线（取洗切炒）、上墙悬空（防潮好擦）、统一容器（视觉统一）。" } };
})(args),
  }));
}

export { apply, inject, name };
