import {
  AlertTriangle,
  CheckCircle,
  CircleAlert,
  LoaderCircle,
  Timer,
  X,
} from "lucide-react-native";
import type { ReactNode } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

type TransferFailureProps = {
  transferredFiles?: number;
  totalFiles?: number;
  dataSent?: string;
  duration?: string;
  failedFiles?: number;
  recipientName?: string;
  errorCode?: string;
  onClose?: () => void;
  onTryAgain?: () => void;
  onCancelTransfer?: () => void;
};

export default function Transfer_faild({
  transferredFiles = 2,
  totalFiles = 4,
  dataSent = "156.2 MB",
  duration = "00:18",
  failedFiles = 2,
  recipientName = "alex123",
  errorCode = "CONNECTION_TIMEOUT",
  onClose,
  onTryAgain,
  onCancelTransfer,
}: TransferFailureProps) {
  return (
    <View className="flex-1 bg-app">
      <ScrollView
        className="flex-1"
        contentContainerClassName="flex-grow items-center justify-center px-5 py-6"
      >
        <View className="relative w-full max-w-[390px] rounded-[24px] border-primary bg-secondary p-6">
          <Pressable
            accessibilityLabel="Close transfer error"
            accessibilityRole="button"
            onPress={onClose}
            className="absolute right-6 top-6 z-10 h-10 w-10 items-center justify-center rounded-full border-default bg-card active:opacity-80"
          >
            <X color={colors.text} size={16} strokeWidth={2.5} />
          </Pressable>

          <View className="items-center pt-5">
            <View className="h-[80px] w-[80px] items-center justify-center rounded-full border-error bg-app shadow-lg">
              <View className="h-[56px] w-[56px] items-center justify-center rounded-full border-error bg-secondary">
                <View className="h-7 w-7 items-center justify-center rounded-full bg-error">
                  <X color={colors.background} size={17} strokeWidth={3} />
                </View>
              </View>
            </View>

            <Text className="mt-3 text-center text-[21px] font-bold tracking-[-0.5px] text-main">
              Transfer Failed
            </Text>
            <Text className="mt-1 text-center text-[13px] text-secondary">
              Something went wrong while sharing your files.
            </Text>
          </View>

          {/* error details section */}
          <View className="mt-4 rounded-[17px] border-error bg-card px-3 py-3">
            <View className="flex-row items-center justify-between gap-2">
              <View className="flex-row items-center gap-2">
                <AlertTriangle
                  color={colors.error}
                  size={15}
                  strokeWidth={2.5}
                />
                <Text className="text-[10px] font-bold text-error">
                  CONNECTION LOST
                </Text>
              </View>
              <Text className="shrink font-mono text-[10px] font-semibold text-muted">
                {errorCode}
              </Text>
            </View>
            <Text className="mt-1 pl-[23px] text-[12px] leading-4 text-main">
              The connection with {recipientName} was interrupted during file
              transfer.
            </Text>
          </View>

          <View className="mt-4 gap-2">
            <View className="flex-row gap-2">
              <StatCard
                icon={
                  <CheckCircle
                    color={colors.primary}
                    size={15}
                    strokeWidth={2.5}
                  />
                }
                label="Transferred"
                value={`${transferredFiles} / ${totalFiles} files`}
              />
              <StatCard
                icon={
                  <LoaderCircle
                    color={colors.primary}
                    size={15}
                    strokeWidth={2.5}
                  />
                }
                label="Data sent"
                value={dataSent}
              />
            </View>
            <View className="flex-row gap-2">
              <StatCard
                icon={
                  <Timer color={colors.primary} size={15} strokeWidth={2.5} />
                }
                label="Duration"
                value={duration}
              />
              <StatCard
                icon={
                  <CircleAlert
                    color={colors.error}
                    size={15}
                    strokeWidth={2.5}
                  />
                }
                label="Failed files"
                value={String(failedFiles)}
                valueClassName="text-error"
              />
            </View>
          </View>

          <View className="mt-5 gap-2">
            <Pressable
              accessibilityRole="button"
              onPress={onTryAgain}
              className="min-h-11 items-center justify-center rounded-full bg-primary-dark shadow-lg active:opacity-80"
            >
              <Text className="text-[14px] font-bold text-main">Try Again</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={onCancelTransfer}
              className="min-h-11 items-center justify-center rounded-full border-error bg-secondary active:opacity-80"
            >
              <Text className="text-[14px] font-bold text-error">
                Cancel Transfer
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

type StatCardProps = {
  icon: ReactNode;
  label: string;
  value: string;
  valueClassName?: string;
};

function StatCard({
  icon,
  label,
  value,
  valueClassName = "text-main",
}: StatCardProps) {
  return (
    <View className="min-h-[54px] min-w-0 flex-1 flex-row items-center gap-2 rounded-[17px] border-default bg-card px-3 py-2">
      {icon}
      <View className="min-w-0 flex-1">
        <Text className="text-[11px] text-secondary">{label}</Text>
        <Text
          className={`text-[13px] font-bold ${valueClassName}`}
          numberOfLines={1}
        >
          {value}
        </Text>
      </View>
    </View>
  );
}

const colors = {
  background: "#0F172B",
  text: "#F8FAFC",
  primary: "#8B5CF6",
  error: "#F87171",
};
