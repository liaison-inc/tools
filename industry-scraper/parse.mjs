function parse(searchResults) {
  const results = _getSearchWithTrees(searchResults);
  const pruneResult = results.map((result) => {
    return {
      ...result,
      trees: _pruneTrees(result.trees),
    };
  });
  return pruneResult;
}

function _pruneTrees(trees) {
  if (!Array.isArray(trees) && !trees.children) {
    return;
  }

  return trees.map((t) => {
    delete t['id'];
    if (t.children) {
      _pruneTrees(t.children);
    }
    return t;
  });
}

function _getSearchWithTrees(data) {
  return data.search_results.filter((result) => result.trees?.length > 0);
}

export default parse;
