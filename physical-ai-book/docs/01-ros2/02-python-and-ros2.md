---
title: 'Lesson 1.2: Python and ROS 2'
---

# Lesson 1.2: Python and ROS 2

## Introduction

In this lesson, you will learn how to use Python to create ROS 2 nodes. By the end of this lesson, you will be able to:

-   Write a simple ROS 2 node in Python.
-   Create a publisher and a subscriber node.
-   Use the `rclpy` library to interact with ROS 2.

## Theoretical Concepts

### The `rclpy` Library

`rclpy` is the official Python client library for ROS 2. It provides a Pythonic interface to all the core ROS 2 concepts, such as nodes, topics, and services.

### Creating a Node

To create a node in Python, you need to initialize the `rclpy` library, create a class that inherits from `rclpy.node.Node`, and then spin the node to keep it running.

### Publishing and Subscribing

You can create publisher and subscriber objects to send and receive messages on topics. You need to specify the message type and the topic name when creating these objects.

## Practical Walkthrough

Let's write a simple publisher and subscriber in Python.

*(Content to be added)*

## Exercises

1.  Write a Python node that publishes a "Hello, World!" message to a topic.
2.  Write a Python node that subscribes to the "Hello, World!" topic and prints the message.
3.  Modify the publisher to send an incrementing number.

## Summary

-   The `rclpy` library is used to write ROS 2 nodes in Python.
-   You can create nodes, publishers, and subscribers using `rclpy`.
-   Spinning a node keeps it running and allows it to process callbacks.
