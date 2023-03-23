let count = 0;
function prune(tree, output = {}) {
  if (tree.name && !tree.children) {
    output['name'] = tree.name;
    return output;
  }

  return tree.reduce((acc, subtree) => {
    return acc.push(prune(subtree, output));
  }, []);
}

function parse(searchResults) {
  const trees = pluckTrees(searchResults);
  pruneTrees(trees);
  return trees;
}

function pruneTrees(trees) {
  if (!Array.isArray(trees) && !trees.children) {
    return;
  }

  return trees.forEach((t) => {
    count++;
    delete t['id'];
    if (t.children) {
      pruneTrees(t.children);
    }
  });
}

function pluckTrees(data) {
  return data.search_results
    .filter((result) => result.trees?.length > 0)
    .flatMap((x) => x.trees);
}

export { pluckTrees, parse };
