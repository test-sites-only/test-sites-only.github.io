/* kerbside storefront runtime: tiny module registry the page chunks plug into */
(function () {
  "use strict";
  var registry = {};
  var queue = (self.__KB_CHUNKS = self.__KB_CHUNKS || []);
  function run(entry) {
    var id = entry[0], factory = entry[1];
    if (registry[id]) return;
    var module = { exports: {} };
    registry[id] = module;
    factory(module, module.exports, function require(dep) { return registry[dep] && registry[dep].exports; });
  }
  queue.forEach(run);
  queue.push = function (entry) { Array.prototype.push.call(queue, entry); run(entry); return queue.length; };
  self.__KB_REQUIRE = function (id) { return registry[id] && registry[id].exports; };
})();
