import {
  Check,
  Clock3,
  Database,
  FolderOpen,
  X,
} from "lucide-react-native";
import type { ReactNode } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

type TransferSuccessProps = {
  fileCount?: number;
  totalData?: string;
  timeSpent?: string;
  recipientName?: string;
  recipientPlatform?: string;
  onClose?: () => void;
  onDone?: () => void;
  onViewDetails?: () => void;
};

export default function Transfer_success({
  fileCount = 4,
  totalData = "324.5 MB",
  timeSpent = "00:24",
  recipientName = "alex123",
  recipientPlatform = "Android",
  onClose,
  onDone,
  onViewDetails,
}: TransferSuccessProps) {
  return (
    <View className="flex-1 bg-app">
      <ScrollView
        className="flex-1"
        contentContainerClassName="flex-grow items-center justify-center px-5 py-6"
      >
        <View className="relative w-full max-w-[390px] rounded-[24px] border-primary bg-secondary p-6">
          <Pressable
            accessibilityLabel="Close transfer summary"
            accessibilityRole="button"
            onPress={onClose}
            className="absolute right-6 top-6 z-10 h-10 w-10 items-center justify-center rounded-full border-default bg-card active:opacity-80"
          >
            <X color={colors.text} size={16} strokeWidth={2.5} />
          </Pressable>

          <View className="items-center pt-5">
            <View className="relative h-[80px] w-[80px] items-center justify-center rounded-full border-cyan bg-app">
              <View className="h-[56px] w-[56px] items-center justify-center rounded-full border-cyan bg-secondary">
                <View className="h-7 w-7 items-center justify-center rounded-full bg-success">
                  <Check color={colors.background} size={18} strokeWidth={3} />
                </View>
              </View>
              <View className="absolute left-0 top-[-5px] h-2 w-2 rounded-full bg-success" />
              <View className="absolute right-0 top-0 h-[6px] w-[6px] rounded-full bg-primary" />
              <View className="absolute bottom-[-3px] left-[-3px] h-[6px] w-[6px] rounded-full bg-primary" />
              <View className="absolute bottom-[-7px] right-2 h-2 w-2 rounded-full bg-success" />
            </View>

            <Text className="mt-3 text-center text-[21px] font-bold tracking-[-0.5px] text-main">
              Transfer Complete!
            </Text>
            <Text className="mt-1 text-center text-[13px] text-secondary">
              Your files have been successfully shared.
            </Text>
          </View>

          <View className="mt-4 flex-row gap-2">
            <StatCard
              icon={<FolderOpen color={colors.text} size={16} strokeWidth={2.5} />}
              label="Files shared"
              value={`${fileCount} Files`}
            />
            <StatCard
              icon={<Database color={colors.text} size={16} strokeWidth={2.5} />}
              label="Total data"
              value={totalData}
            />
            <StatCard
              icon={<Clock3 color={colors.text} size={16} strokeWidth={2.5} />}
              label="Time spent"
              value={timeSpent}
            />
          </View>

          <View className="mt-4 min-h-[62px] flex-row items-center gap-2 rounded-[17px] border-default bg-app px-3 py-2">
            <View className="relative h-10 w-10 items-center justify-center rounded-full border-primary bg-secondary">
              <Text className="text-[22px]">🍎</Text>
              <View className="absolute bottom-[-2px] right-[-2px] h-3 w-3 rounded-full border-default bg-success" />
            </View>
            <View className="min-w-0 flex-1">
              <Text className="text-[14px] font-bold text-main">
                {recipientName}
              </Text>
              <Text className="text-[11px] text-secondary">
                {recipientPlatform}
              </Text>
            </View>
            <Text className="shrink text-right text-[11px] font-semibold text-success">
              Successfully received
            </Text>
          </View>

          <View className="mt-5 gap-2">
            <Pressable
              accessibilityRole="button"
              onPress={onDone}
              className="min-h-11 items-center justify-center rounded-full bg-primary-dark shadow-lg active:opacity-80"
            >
              <Text className="text-[14px] font-bold text-main">Done</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={onViewDetails}
              className="min-h-11 items-center justify-center rounded-full border-default bg-card active:opacity-80"
            >
              <Text className="text-[14px] font-bold text-main">
                View Transfer Details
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
};

function StatCard({ icon, label, value }: StatCardProps) {
  return (
    <View className="min-w-0 flex-1 items-center rounded-[17px] border-default bg-card px-2 py-3">
      <View className="h-8 w-8 items-center justify-center rounded-full border-primary bg-secondary">
        {icon}
      </View>
      <Text className="mt-2 text-center text-[10px] font-bold uppercase tracking-wide text-secondary">
        {label}
      </Text>
      <Text className="mt-1 text-center text-[13px] font-bold text-main">
        {value}
      </Text>
    </View>
  );
}

const colors = {
  background: "#0F172B",
  text: "#F8FAFC",
};
