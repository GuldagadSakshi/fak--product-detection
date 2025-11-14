const { Web3 } = require('web3');
const contractABI = require('./FakeProductRegistryABI.json');

const web3 = new Web3(process.env.GANACHE_URL || 'http://127.0.0.1:7545');
const contractAddress = process.env.CONTRACT_ADDRESS;
let contract = null;

if (contractAddress) {
  contract = new web3.eth.Contract(contractABI, contractAddress);
}

const getAccounts = async () => {
  return await web3.eth.getAccounts();
};

const addProductToBlockchain = async (productId, name, company, batchNumber, manufactureDate) => {
  try {
    const accounts = await getAccounts();
    const result = await contract.methods.addProduct(productId, name, company, batchNumber, manufactureDate).send({ from: accounts[0], gas: 3000000 });
    return { success: true, transactionHash: result.transactionHash, blockNumber: result.blockNumber };
  } catch (error) {
    console.error('Blockchain error:', error);
    return { success: false, error: error.message };
  }
};

const verifyProductOnBlockchain = async (productId) => {
  try {
    const result = await contract.methods.verifyProduct(productId).call();
    return { success: true, product: { productId: result[0], name: result[1], company: result[2], batchNumber: result[3], manufactureDate: result[4], manufacturer: result[5], exists: result[6] } };
  } catch (error) {
    console.error('Blockchain verification error:', error);
    return { success: false, error: error.message };
  }
};

module.exports = { web3, contract, getAccounts, addProductToBlockchain, verifyProductOnBlockchain };
