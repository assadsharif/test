---
title: 'Lesson 1.1: ROS 2 Fundamentals'
---

# Lesson 1.1: ROS 2 Fundamentals

## Introduction

In this lesson, you will learn about the fundamental concepts of the Robot Operating System (ROS 2). By the end of this lesson, you will be able to:

-   Understand what ROS 2 is and why it's used.
-   Explain the concepts of ROS 2 nodes, topics, and services.
-   Use command-line tools to inspect ROS 2 systems.

## Theoretical Concepts

### What is ROS 2?

ROS 2 is a set of software libraries and tools that help you build robot applications. It is a flexible framework for writing robot software, from low-level device drivers to high-level algorithms.

### ROS 2 Nodes

A node is a process that performs computation. In ROS 2, a robot system is comprised of many nodes. For example, you might have a node for controlling the wheels, a node for reading sensor data, and a node for planning a path.

### ROS 2 Topics

Topics are named buses over which nodes exchange messages. Topics have anonymous publish/subscribe semantics, which decouples the production of information from its consumption.

### ROS 2 Services

Services are another way for nodes to communicate. They are based on a call-and-response model, where a client node sends a request to a server node and waits for a response.

## Practical Walkthrough

Let's use some command-line tools to see these concepts in action.

*(Content to be added)*

## Exercises

1.  List all the running nodes in a ROS 2 system.
2.  Echo the messages on a specific topic.
3.  Call a service from the command line.

## Summary

-   ROS 2 is a framework for building robot applications.
-   Nodes are the main computational units in ROS 2.
-   Topics provide a publish/subscribe mechanism for message passing.
-   Services provide a request/response mechanism for node communication.
