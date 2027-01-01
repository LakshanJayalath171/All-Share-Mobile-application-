import {
    Check,
    Database,
    FolderOpen,
    Inbox,
    LockKeyhole,
    Shapes,
    ShieldCheck,
    X,
} from "lucide-react-native";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";

type IncomingRequestProps = {
  senderName?: string;
  deviceName?: string;
  fileCount?: number;
  totalSize?: string;
  fileTypes?: string;
  onDecline?: () => void;
  onAccept?: (pin: string) => void;
};

export default function Incomming_request({
  senderName = "shan789",
  deviceName = "Windows PC",
  fileCount = 4,
  totalSize = "324.5 MB",
  fileTypes = "Images, Videos, Documents",
  onDecline,
  onAccept,
}: IncomingRequestProps) {
  const [pin, setPin] = useState("");

  return (
    <View className="flex-1 bg-app">
      <ScrollView
        className="flex-1"
        contentContainerClassName="flex-grow items-center justify-center px-5 py-6"
        keyboardShouldPersistTaps="handled"
      >
        <View className="w-full max-w-[390px] rounded-[24px] border-primary bg-secondary p-6">
          <View className="items-center">
            <View className="mb-2 h-12 w-12 items-center justify-center rounded-full border-primary bg-card">
              <Inbox color={colors.text} size={20} strokeWidth={2.5} />
            </View>
            <Text className="text-center text-[21px] font-bold tracking-[-0.5px] text-main">
              Incoming File Request
            </Text>
            <Text className="mt-[3px] text-center text-[13px] text-secondary">
              Someone wants to share files with you.
            </Text>
          </View>

          <View className="mt-[18px] items-center justify-center rounded-[24px] border-default bg-app py-3">
            <View className="relative h-[60px] w-[60px] items-center justify-center rounded-full border-primary bg-secondary shadow-lg">
              <Text className="text-[28px]">🍊</Text>
              <View className="absolute bottom-[-1px] right-[-2px] h-[15px] w-[15px] rounded-full border-default bg-success" />
            </View>
            <Text className="mt-[5px] text-[16px] font-bold text-main">
              {senderName}
            </Text>
            <Text className="mt-px text-[12px] text-secondary">
              {deviceName}
            </Text>
          </View>

          <View className="mt-4 gap-[7px] rounded-[17px] border-default bg-card px-3 py-[10px]">
            <DetailRow
              icon={
                <FolderOpen color={colors.text} size={16} strokeWidth={2.5} />
              }
              label="Total files"
              value={String(fileCount)}
            />
            <DetailRow
              icon={
                <Database color={colors.cyan} size={16} strokeWidth={2.5} />
              }
              label="Total size"
              value={totalSize}
            />
            <DetailRow
              icon={<Shapes color={colors.text} size={16} strokeWidth={2.5} />}
              label="File types"
              value={fileTypes}
            />
          </View>

          <View className="mt-[14px] min-h-[34px] flex-row items-center gap-2 rounded-[18px] border-primary bg-card px-[11px]">
            <ShieldCheck color={colors.text} size={16} strokeWidth={2.5} />
            <Text className="shrink text-[11px] font-semibold text-main">
              Only accept files from people you trust.
            </Text>
          </View>

          <View className="mt-[9px] min-h-[42px] flex-row items-center gap-2 rounded-[15px] border-default bg-app pl-3 pr-[10px]">
            <LockKeyhole color={colors.muted} size={15} strokeWidth={2.5} />
            <Text className="flex-1 text-[12px] text-muted">Transfer PIN</Text>
            <TextInput
              accessibilityLabel="Transfer PIN"
              autoCapitalize="none"
              keyboardType="number-pad"
              maxLength={4}
              onChangeText={setPin}
              placeholder="••••"
              placeholderTextColor={colors.text}
              returnKeyType="done"
              secureTextEntry
              selectionColor={colors.primaryLight}
              className="h-[30px] w-20 rounded-lg bg-card py-0 text-center text-[13px] font-bold tracking-[4px] text-main"
              value={pin}
            />
          </View>

          <View className="mt-[19px] flex-row gap-2">
            <Pressable
              accessibilityRole="button"
              onPress={onDecline}
              className="min-h-11 flex-1 flex-row items-center justify-center gap-[7px] rounded-full border-light bg-secondary active:opacity-80"
            >
              <X color={colors.error} size={15} strokeWidth={3} />
              <Text className="text-[13px] font-bold text-error">Decline</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => onAccept?.(pin)}
              className="min-h-11 flex-1 flex-row items-center justify-center gap-[7px] rounded-full bg-primary-dark shadow-lg active:opacity-80"
            >
              <Check color={colors.text} size={15} strokeWidth={3} />
              <Text className="text-[13px] font-bold text-main">Accept</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

type DetailRowProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
};

function DetailRow({ icon, label, value }: DetailRowProps) {
  return (
    <View className="min-h-[18px] flex-row items-center justify-between gap-2">
      <View className="flex-row items-center gap-2">
        {icon}
        <Text className="text-[12px] text-secondary">{label}</Text>
      </View>
      <Text className="shrink text-right text-[13px] font-bold text-main">
        {value}
      </Text>
    </View>
  );
}

const colors = {
  primaryLight: "#A78BFA",
  text: "#F8FAFC",
  muted: "#64748B",
  cyan: "#22D3EE",
  error: "#F87171",
};
