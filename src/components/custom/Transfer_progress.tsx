import { router } from "expo-router";
import {
    ArrowLeft,
    Check,
    Clock3,
    FileText,
    Folder,
    Gauge,
    Image as ImageIcon,
    MoreVertical,
    Music2,
    Smartphone,
    Timer,
    Video,
    X,
} from "lucide-react-native";
import type { ReactNode } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type TransferProgressProps = {
  onCancelTransfer?: () => void;
};

type TransferFile = {
  name: string;
  size: string;
  progress: number;
  status: string;
  kind: "image" | "video" | "audio" | "document";
};

const transferFiles: TransferFile[] = [
  {
    name: "screenshot_1.jpg",
    size: "675 KB",
    progress: 65,
    status: "Transferring",
    kind: "image",
  },
  {
    name: "prototype_video.mp4",
    size: "275.6 MB",
    progress: 100,
    status: "Completed",
    kind: "video",
  },
  {
    name: "bg_music.mp3",
    size: "8.6 MB",
    progress: 40,
    status: "Transferring",
    kind: "audio",
  },
  {
    name: "document.pdf",
    size: "2.4 MB",
    progress: 0,
    status: "Waiting",
    kind: "document",
  },
];

const fileIcons = {
  image: ImageIcon,
  video: Video,
  audio: Music2,
  document: FileText,
};

const Transfer_progress = ({ onCancelTransfer }: TransferProgressProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-app">
      <ScrollView
        className="flex-1"
        contentContainerClassName="flex-grow px-5 pt-4"
        showsVerticalScrollIndicator={false}
      >
        {/* header navigators and controllers */}
        <View className="flex-row items-center justify-between">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            className="h-10 w-10 items-center justify-center rounded-full border-default bg-card active:opacity-80"
            onPress={() => {
              if (router.canGoBack()) router.back();
            }}
          >
            <ArrowLeft color="#e2e8f0" size={19} strokeWidth={2.5} />
          </Pressable>

          <View className="items-center">
            <Text className="text-[16px] font-bold text-main">
              File Transfer
            </Text>
            <Text className="text-[12px] text-secondary">Sending files</Text>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="More transfer options"
            className="h-10 w-10 items-center justify-center rounded-full border-default bg-card active:opacity-80"
          >
            <MoreVertical color="#e2e8f0" size={19} strokeWidth={2.5} />
          </Pressable>
        </View>

        {/* device info */}
        <View className="mt-3 flex-row items-center  gap-2 border-b border-default pb-3 px-3 py-2">
          {/* device infiormation */}
          <View className="relative h-10 w-10  items-center justify-center rounded-full border-primary bg-card ">
            <Smartphone color="#a78bfa" size={20} strokeWidth={2} />
            <View className="absolute bottom-0 right-0 h-3 w-3 rounded-full border border-app bg-success" />
          </View>

          <View className="min-w-0 flex-1">
            <Text className="text-[14px] font-bold text-main">alex123</Text>
            <Text className="text-[12px] text-secondary">Android</Text>
          </View>

          {/* connection status */}
          <View className="flex-row items-center gap-1.5 rounded-full border border-default px-2.5 py-1">
            <View className="h-1.5 w-1.5 rounded-full bg-success" />
            <Text className="text-[11px] font-semibold text-success">
              Connected
            </Text>
          </View>

          {/* <View className="flex-row items-center gap-1.5 rounded-full border border-default px-2.5 py-1">
            <View className="h-1.5 w-1.5 rounded-full bg-error" />
            <Text className="text-[11px] font-semibold text-error">
              Disconnected
            </Text>
          </View> */}
        </View>

        <View className="items-center pt-5">
          <View className="h-[168px] w-[168px] items-center justify-center">
            <View className="absolute h-[168px] w-[168px] rounded-full border-[9px] border-card" />
            <View
              className="absolute h-[168px] w-[168px] rounded-full border-[9px] border-primary-light border-t-transparent"
              style={{ transform: [{ rotate: "-45deg" }] }}
            />
            <View className="h-[132px] w-[132px] items-center justify-center rounded-full border border-default bg-app">
              <Text className="text-[30px] font-bold leading-9 text-main">
                75%
              </Text>
              <Text className="mt-0.5 text-[11px] font-semibold text-secondary">
                Overall Progress
              </Text>
            </View>
          </View>
          <Text className="mt-2 text-[14px] font-bold text-main">
            18.3 MB of 24.5 MB
          </Text>
          <Text className="mt-0.5 text-[12px] text-secondary">
            2 files remaining
          </Text>
        </View>

        <View className="mt-4 flex-row items-center justify-between">
          <Text className="text-[16px] font-bold text-main">
            Transferring Files
          </Text>
          <Text className="font-mono text-[10px] font-semibold tracking-wide text-secondary">
            4 ITEMS
          </Text>
        </View>

        <View className="mt-1">
          {transferFiles.map((file) => (
            <TransferFileRow file={file} key={file.name} />
          ))}
        </View>
      </ScrollView>

      <View
        className="px-5 pt-2"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
      >
        <View className="flex-row items-center justify-between rounded-[22px] border-default bg-card px-3 py-2.5">
          <TransferStat
            icon={<Gauge color="#a78bfa" size={14} strokeWidth={2.5} />}
            value="2.1 MB/s"
            label="Speed"
          />
          <TransferStat
            icon={<Timer color="#a78bfa" size={14} strokeWidth={2.5} />}
            value="00:12"
            label="Left"
          />
          <TransferStat
            icon={<Folder color="#a78bfa" size={14} strokeWidth={2.5} />}
            value="4"
            label="Files"
          />
          <TransferStat
            icon={<Clock3 color="#a78bfa" size={14} strokeWidth={2.5} />}
            value="24.5 MB"
            label="Total"
          />
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Cancel transfer"
          className="mt-2 h-11 flex-row items-center justify-center gap-2 rounded-full border border-error bg-card active:opacity-80"
          onPress={onCancelTransfer}
        >
          <X color="#f87171" size={16} strokeWidth={2.5} />
          <Text className="text-[14px] font-bold text-error">
            Cancel Transfer
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

type TransferFileRowProps = {
  file: TransferFile;
};

function TransferFileRow({ file }: TransferFileRowProps) {
  const FileIcon = fileIcons[file.kind];
  const isComplete = file.progress === 100;
  const isWaiting = file.progress === 0;
  const color = isComplete ? "#34d399" : isWaiting ? "#64748b" : "#a78bfa";

  return (
    <View className="border-b border-default px-3 py-2 my-1 rounded-lg">
      <View className="flex-row items-center gap-2.5">
        <View
          className={`h-8 w-8 items-center justify-center rounded-full border ${
            isComplete
              ? "border-default bg-card"
              : isWaiting
                ? "border-default bg-card"
                : "border-primary bg-card"
          }`}
        >
          <FileIcon color={color} size={14} strokeWidth={2.3} />
        </View>

        <View className="min-w-0 flex-1">
          <Text className="text-[13px] font-bold text-main" numberOfLines={1}>
            {file.name}
          </Text>
          <Text
            className={`text-[11px] ${
              isComplete ? "text-success" : "text-secondary"
            }`}
            numberOfLines={1}
          >
            {file.size} · {file.status}
          </Text>
        </View>

        <View className="min-w-[42px] flex-row items-center justify-end gap-1">
          <Text
            className={`text-[11px] font-bold ${
              isComplete
                ? "text-success"
                : isWaiting
                  ? "text-muted"
                  : "text-main"
            }`}
          >
            {file.progress}%
          </Text>
          {isComplete ? (
            <View className="h-3.5 w-3.5 items-center justify-center rounded-full bg-success">
              <Check color="#0f172b" size={10} strokeWidth={3} />
            </View>
          ) : isWaiting ? (
            <Clock3 color="#64748b" size={13} strokeWidth={2} />
          ) : null}
        </View>
      </View>

      <View
        className={`mt-1.5 h-1.5 overflow-hidden rounded-full ${
          isComplete ? "bg-secondary" : "bg-primary-dark"
        }`}
      >
        <View
          className={`h-full rounded-full ${
            isComplete ? "bg-success" : "bg-primary-light"
          }`}
          style={{ width: `${file.progress}%` }}
        />
      </View>
    </View>
  );
}

type TransferStatProps = {
  icon: ReactNode;
  label: string;
  value: string;
};

function TransferStat({ icon, label, value }: TransferStatProps) {
  return (
    <View className="min-w-0 flex-1 items-center">
      {icon}
      <Text
        className="mt-1 text-center font-mono text-[11px] font-bold text-main"
        numberOfLines={1}
      >
        {value}
      </Text>
      <Text className="text-[10px] text-secondary">{label}</Text>
    </View>
  );
}

export default Transfer_progress;
