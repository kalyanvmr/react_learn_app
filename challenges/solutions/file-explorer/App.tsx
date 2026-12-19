import type { NodeIntf, NodeOrNull } from "./utils/node.interface";
import Tree from "./components/Tree";
import { fileExplorerData } from "./utils/data";
import styles from "./styles.module.css";
import { useState } from "react";

function App() {
  const [data, setData] = useState<NodeIntf>(fileExplorerData as NodeIntf);

  // Rebuild the path to a changed folder without mutating existing nodes.
  function editFolder(
    parent: NodeIntf,
    change: (nodes: NodeIntf[]) => NodeIntf[],
  ) {
    function visit(folder: NodeIntf): NodeIntf {
      if (folder.id === parent.id)
        return { ...folder, nodes: change(folder.nodes ?? []) };
      if (!folder.nodes) return folder;
      const children = folder.nodes.map(visit);
      return children.every((child, i) => child === folder.nodes?.[i])
        ? folder
        : { ...folder, nodes: children };
    }
    setData((previous) => visit(previous));
  }

  const onNodeAddition = (parent: NodeIntf, node: NodeIntf) =>
    editFolder(parent, (nodes) => [...nodes, { ...node, nodes: [] }]);

  const onNodeDeletion = (parent: NodeIntf, node: NodeIntf) =>
    editFolder(parent, (nodes) =>
      nodes.filter((child) => child.id !== node.id),
    );

  const onNodeUpdate = (parent: NodeIntf, node: NodeIntf, name: string) =>
    editFolder(parent, (nodes) =>
      nodes.map((child) => (child.id === node.id ? { ...child, name } : child)),
    );

  /**
   * Validate the name of node
   * @param parent
   * @param node The current node. If `null`, then it means it is going to be a "new" node
   * @param name
   */
  const validateNode = (
    parent: NodeOrNull,
    node: NodeIntf | null,
    name: string,
  ): boolean => {
    if (parent === null) return true;
    if (typeof parent.nodes === "undefined") return true;
    if (name === "") return false;

    // Find a node with same name
    const idx = parent.nodes?.findIndex(
      (n) => n.id !== node?.id && n.name === name,
    );
    return idx === -1;
  };

  return (
    <div className={styles.app}>
      <Tree
        node={data}
        parent={null}
        onNodeAddition={onNodeAddition}
        onNodeDeletion={onNodeDeletion}
        onNodeUpdate={onNodeUpdate}
        validateNode={validateNode}
      />
    </div>
  );
}

export default App;
