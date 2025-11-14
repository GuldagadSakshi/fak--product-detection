// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract FakeProductRegistry {
    struct Product {
        string productId;
        string name;
        string company;
        string batchNumber;
        string manufactureDate;
        address manufacturer;
        bool exists;
    }

    mapping(string => Product) private products;

    event ProductAdded(string productId, string name, string company, address manufacturer);

    function addProduct(string memory _productId, string memory _name, string memory _company, string memory _batchNumber, string memory _manufactureDate) public {
        require(!products[_productId].exists, "Product already exists");
        products[_productId] = Product(_productId, _name, _company, _batchNumber, _manufactureDate, msg.sender, true);
        emit ProductAdded(_productId, _name, _company, msg.sender);
    }

    function verifyProduct(string memory _productId) public view returns (string memory, string memory, string memory, string memory, string memory, address, bool) {
        Product memory product = products[_productId];
        return (product.productId, product.name, product.company, product.batchNumber, product.manufactureDate, product.manufacturer, product.exists);
    }

    function productExists(string memory _productId) public view returns (bool) {
        return products[_productId].exists;
    }
}
