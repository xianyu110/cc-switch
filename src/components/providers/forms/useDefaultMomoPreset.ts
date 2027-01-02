import { useEffect, useRef } from "react";

/**
 * 新增供应商时默认选中并套用 MomoAI 预设。
 * 只在新增（enabled）时执行一次；编辑已有供应商不改。
 * 用户随后点「自定义配置」或其他预设，仍走原来的选择逻辑。
 */
export function useDefaultMomoPreset(
  enabled: boolean,
  entries: ReadonlyArray<{ id: string; preset: { name?: string } }>,
  apply: (id: string) => void,
) {
  const applyRef = useRef(apply);
  applyRef.current = apply;
  const done = useRef(false);

  useEffect(() => {
    if (!enabled || done.current) return;
    const entry = entries.find((item) => item.preset.name === "MomoAI");
    if (!entry) return;
    done.current = true;
    applyRef.current(entry.id);
  }, [enabled, entries]);
}
