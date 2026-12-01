// swift-tools-version: 5.7
import PackageDescription

let package = Package(
    name: "ReactNativeVoiceProcessor",
    platforms: [.iOS(.v13)],
    products: [
        .library(
            name: "ReactNativeVoiceProcessor",
            targets: ["ReactNativeVoiceProcessor", "ReactNativeVoiceProcessorBridge"]
        )
    ],
    dependencies: [
        .package(
            url: "https://github.com/Picovoice/ios-voice-processor.git",
            .upToNextMinor(from: "1.2.0")
        ),
        .package(name: "ReactNative", path: "../../../../xcframeworks"),
        .package(name: "React-GeneratedCode", path: "../../../ios"),
    ],
    targets: [
        .target(
            name: "ReactNativeVoiceProcessor",
            dependencies: [
                .product(name: "ios_voice_processor", package: "ios-voice-processor"),
                .product(name: "ReactHeaders", package: "ReactNative"),
                .product(name: "ReactNativeHeaders", package: "ReactNative"),
                .product(name: "ReactNativeDependenciesHeaders", package: "ReactNative"),
            ],
            path: "ios",
            sources: ["VoiceProcessor.swift"]
        ),
        .target(
            name: "ReactNativeVoiceProcessorBridge",
            dependencies: [
                .product(name: "ReactHeaders", package: "ReactNative"),
                .product(name: "ReactNativeHeaders", package: "ReactNative"),
                .product(name: "ReactNativeDependenciesHeaders", package: "ReactNative"),
            ],
            path: "ios",
            sources: ["VoiceProcessor.m"],
            publicHeadersPath: "include",
            linkerSettings: [.unsafeFlags(["-ObjC"])]
        ),
    ],
    swiftLanguageVersions: [.v5],
    cxxLanguageStandard: .cxx17
)