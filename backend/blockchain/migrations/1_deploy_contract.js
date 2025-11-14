const FakeProductRegistry = artifacts.require("FakeProductRegistry");
module.exports = function (deployer) {
  deployer.deploy(FakeProductRegistry);
};
