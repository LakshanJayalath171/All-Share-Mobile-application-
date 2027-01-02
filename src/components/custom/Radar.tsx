import { router } from "expo-router";
import { ArrowLeft, Pause, Play, Radio, Smartphone } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
    type DimensionValue,
} from "react-native";
import Animated, {
    cancelAnimation,
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withRepeat,
    withSequence,
    withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const RADAR_PURPLE = "#8b5cf6";
const RADAR_PURPLE_LIGHT = "#a78bfa";

type RadarProps = {
  size: number;
  isSearching: boolean;
};

type RadarWaveProps = {
  delay: number;
  isSearching: boolean;
  size: number;
};

type RadarDotProps = {
  delay: number;
  isSearching: boolean;
  left: DimensionValue;
  top: DimensionValue;
};

// radar graphic component that includes the radar waves, scanner, rings, and device dots
const RadarWave = ({ delay, isSearching, size }: RadarWaveProps) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    if (isSearching) {
      progress.value = withDelay(
        delay,
        withRepeat(
          withTiming(1, {
            duration: 3000,
            easing: Easing.out(Easing.quad),
          }),
          -1,
          false,
        ),
      );
    } else {
      cancelAnimation(progress);
      progress.value = 0;
    }

    return () => cancelAnimation(progress);
  }, [delay, isSearching, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: isSearching ? 0.3 * (1 - progress.value) : 0,
    transform: [{ scale: 0.18 + progress.value * 0.82 }],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      className="absolute rounded-full border border-primary"
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderColor: "rgba(167, 139, 250, 0.75)",
        },
        animatedStyle,
      ]}
    />
  );
};

// blinking dot component that represents a nearby device on the radar
const RadarDot = ({ delay, isSearching, left, top }: RadarDotProps) => {
  const pulse = useSharedValue(0);

  useEffect(() => {
    if (isSearching) {
      pulse.value = withDelay(
        delay,
        withRepeat(
          withSequence(
            withTiming(1, {
              duration: 800,
              easing: Easing.inOut(Easing.ease),
            }),
            withTiming(0, {
              duration: 800,
              easing: Easing.inOut(Easing.ease),
            }),
          ),
          -1,
          false,
        ),
      );
    } else {
      cancelAnimation(pulse);
      pulse.value = 0;
    }

    return () => cancelAnimation(pulse);
  }, [delay, isSearching, pulse]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: 0.65 + pulse.value * 0.35,
    transform: [{ scale: 0.8 + pulse.value * 0.45 }],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      className="absolute h-1.5 w-1.5 rounded-full bg-primary-light"
      style={[styles.deviceDotGlow, { left, top }, animatedStyle]}
    />
  );
};

// radar graphic component that includes the radar waves, scanner, rings, and device dots
const RadarGraphic = ({ isSearching, size }: RadarProps) => {
  const rotation = useSharedValue(0);
  const innerSize = size * 0.76;
  const middleSize = size * 0.56;
  const innerRingSize = size * 0.34;

  useEffect(() => {
    if (isSearching) {
      rotation.value = withRepeat(
        withTiming(-360, {
          duration: 14000,
          easing: Easing.linear,
        }),
        -1,
        false,
      );
    } else {
      cancelAnimation(rotation);
      rotation.value = 0;
    }

    return () => cancelAnimation(rotation);
  }, [isSearching, rotation]);

  const scannerStyle = useAnimatedStyle(() => ({
    opacity: isSearching ? 1 : 0,
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View
      accessibilityLabel="Animated radar showing nearby devices"
      className="items-center justify-center overflow-hidden rounded-full border border-primary bg-app"
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: "rgba(139, 92, 246, 0.035)",
        },
      ]}
    >
      {/* radar waves */}
      <RadarWave delay={0} isSearching={isSearching} size={size} />
      <RadarWave delay={1000} isSearching={isSearching} size={size} />
      <RadarWave delay={2000} isSearching={isSearching} size={size} />

      {/* scanner */}
      <Animated.View
        pointerEvents="none"
        className="absolute inset-0"
        style={scannerStyle}
      >
        <View
          className="absolute right-0 top-0 overflow-hidden"
          style={{ width: size / 2, height: size / 2 }}
        >
          <View
            className="absolute top-0 bg-primary"
            style={{
              width: size,
              height: size,
              borderRadius: size / 2,
              left: -size / 2,
              opacity: 0.15,
            }}
          />
          <View
            className="absolute left-0 top-0 h-full w-px bg-primary-light"
            style={{ opacity: 0.7 }}
          />
        </View>
      </Animated.View>

      {/* center crosshair */}
      <View pointerEvents="none" className="absolute inset-0">
        <View className="absolute  left-1/2 top-0 w-px bg-primary opacity-10" />
        <View className="absolute left-0 right-0 top-1/2 h-px bg-primary opacity-10" />
        <View
          className="absolute left-[40px] top-1/2 h-px w-[70%] border-t border-dashed border-primary opacity-35"
          style={{ transform: [{ rotate: "45deg" }] }}
        />
        <View
          className="absolute left-[40px] top-1/2 h-px w-[70%] border-t border-dashed border-primary opacity-35"
          style={{ transform: [{ rotate: "-45deg" }] }}
        />
      </View>

      {/* rings */}
      {[innerSize, middleSize, innerRingSize].map((ringSize) => (
        <View
          key={ringSize}
          pointerEvents="none"
          className="absolute rounded-full border border-primary opacity-25"
          style={{
            width: ringSize,
            height: ringSize,
            borderRadius: ringSize / 2,
          }}
        />
      ))}

      {/* blinking dots */}
      <RadarDot delay={150} isSearching={isSearching} left="18%" top="48%" />
      <RadarDot delay={500} isSearching={isSearching} left="60%" top="90%" />
      <RadarDot delay={850} isSearching={isSearching} left="43%" top="15%" />
      <RadarDot delay={350} isSearching={isSearching} left="80%" top="30%" />

      {/* local device */}
      <View
        className="absolute left-[148px] top-[158px] items-center"
        style={{ transform: [{ translateX: -48 }, { translateY: -58 }] }}
      >
        <View
          className="h-[80px] w-[80px] items-center justify-center rounded-full border-2 border-primary bg-secondary"
          style={styles.localDeviceGlow}
        >
          <View className="h-14 w-14 items-center justify-center rounded-full bg-app">
            <Smartphone color="#f8fafc" size={20} strokeWidth={1.8} />
            <Text className="mt-1 text-center text-[10px] font-bold text-primary">
              shan_171
            </Text>
            <Text className="text-center text-[6px] text-secondary">
              Your Device
            </Text>
          </View>
        </View>
      </View>

      {/* search results */}
      <View className="absolute left-[195px] top-[100px] items-center ">
        <View
          className="h-[50px] w-[50px] items-center justify-center rounded-full border border-primary bg-secondary"
          style={styles.remoteDeviceGlow}
        >
          <Smartphone color={RADAR_PURPLE_LIGHT} size={20} strokeWidth={1.8} />
        </View>
        <View className="mt-1 items-center rounded-full bg-app px-2 py-1">
          <Text className="text-main text-center text-xs font-bold">
            kasun55
          </Text>
          <Text className="text-secondary text-center text-[10px]">
            Windows
          </Text>
        </View>
      </View>
    </View>
  );
};

// main radar component that includes the header, radar graphic, and footer
const Radar = () => {
  const { height, width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [isSearching, setIsSearching] = useState(true);
  const radarSize = Math.min(width - 48, Math.max(240, height * 0.4), 360);

  const toggleSearching = () => setIsSearching((searching) => !searching);

  return (
    <View
      className="flex-1 bg-app"
      style={{ paddingBottom: Math.max(insets.bottom, 16) }}
    >
      {/* header */}
      <View className="flex-row items-center justify-between px-5 pt-5">
        {/* back button */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          className="h-10 w-10 items-center justify-center rounded-full border border-default bg-card"
          onPress={() => {
            if (router.canGoBack()) router.back();
          }}
        >
          <ArrowLeft color="#e2e8f0" size={19} strokeWidth={2.5} />
        </Pressable>

        {/* wifiname display screen */}
        <View className="flex-row items-center gap-2 rounded-full border border-primary bg-card px-3 py-1.5">
          <View className="h-2 w-2 rounded-full bg-success" />
          <Text className="text-main text-[11px] font-bold tracking-wide">
            LOCAL WI-FI
          </Text>
        </View>

        {/* toggle searching */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            isSearching ? "Pause device search" : "Restart device search"
          }
          className="h-10 w-10 items-center justify-center rounded-full border border-default bg-card"
          onPress={toggleSearching}
        >
          {isSearching ? (
            <Pause color="#e2e8f0" size={17} fill="#e2e8f0" />
          ) : (
            <Play color="#e2e8f0" size={17} fill="#e2e8f0" />
          )}
        </Pressable>
      </View>

      {/* main spinning radar content */}
      <View className="flex-1 items-center justify-center px-5">
        {/* main radar graphic */}
        <RadarGraphic isSearching={isSearching} size={radarSize} />

        {/* device searching status information */}
        <View className="mt-5 items-center">
          <View className="flex-row items-center justify-center gap-2">
            <Radio
              color={isSearching ? RADAR_PURPLE_LIGHT : "#64748b"}
              size={17}
              strokeWidth={2.2}
            />
            <Text className="text-main text-center text-xl font-bold">
              {isSearching ? "Searching for nearby devices" : "Search paused"}
            </Text>
          </View>
          <Text className="mt-1.5 text-center text-sm text-secondary">
            {isSearching
              ? "4 devices found · Tap a receiver to share files"
              : "4 devices found · Restart to continue searching"}
          </Text>
        </View>
      </View>

      {/* footer deveice selecter showing button */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          isSearching ? "Stop searching for devices" : "Restart searching"
        }
        className="mx-5 h-12 flex-row items-center justify-center gap-2 rounded-full border border-primary bg-card"
        onPress={toggleSearching}
      >
        <Radio color={RADAR_PURPLE_LIGHT} size={16} strokeWidth={2.2} />
        <Text className="text-main text-sm font-bold">
          {isSearching ? "Select a Device to Share" : "Restart Search"}
        </Text>
      </Pressable>
    </View>
  );
};

// styles for shadows and glows

const styles = StyleSheet.create({
  deviceDotGlow: {
    shadowColor: RADAR_PURPLE,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 7,
    elevation: 4,
  },
  localDeviceGlow: {
    shadowColor: RADAR_PURPLE,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 13,
    elevation: 8,
  },
  remoteDeviceGlow: {
    shadowColor: RADAR_PURPLE,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.72,
    shadowRadius: 9,
    elevation: 5,
  },
});

export default Radar;
