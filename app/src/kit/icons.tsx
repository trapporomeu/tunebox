// Generated from the Puffy Filled icon bank (Icons8, https://icons8.com).
// Each icon is a PNG used as a mask, so it takes the text color and works
// in light and dark themes. Component names follow the ones the app used
// before (Phosphor), so call sites keep their names and aliases.
import {
  type CSSProperties,
  type ForwardRefExoticComponent,
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
  type RefAttributes,
} from 'react';
import i_audio_wave from '@/assets/icons/audio-wave.png';
import i_block_microphone from '@/assets/icons/block-microphone.png';
import i_book from '@/assets/icons/book.png';
import i_box from '@/assets/icons/box.png';
import i_cancel from '@/assets/icons/cancel.png';
import i_chat_message from '@/assets/icons/chat-message.png';
import i_checked from '@/assets/icons/checked.png';
import i_checklist from '@/assets/icons/checklist.png';
import i_checkmark from '@/assets/icons/checkmark.png';
import i_chevron_down from '@/assets/icons/chevron-down.png';
import i_chevron_right from '@/assets/icons/chevron-right.png';
import i_chevron_up from '@/assets/icons/chevron-up.png';
import i_christmas_star from '@/assets/icons/christmas-star.png';
import i_circled from '@/assets/icons/circled.png';
import i_circled_dot from '@/assets/icons/circled-dot.png';
import i_clapperboard from '@/assets/icons/clapperboard.png';
import i_clipboard from '@/assets/icons/clipboard.png';
import i_cloud from '@/assets/icons/cloud.png';
import i_cloud_cross from '@/assets/icons/cloud-cross.png';
import i_collapse from '@/assets/icons/collapse.png';
import i_copy from '@/assets/icons/copy.png';
import i_crescent_moon from '@/assets/icons/crescent-moon.png';
import i_cut from '@/assets/icons/cut.png';
import i_delete_sign from '@/assets/icons/delete-sign.png';
import i_dice from '@/assets/icons/dice.png';
import i_disconnected from '@/assets/icons/disconnected.png';
import i_document from '@/assets/icons/document.png';
import i_download from '@/assets/icons/download.png';
import i_drag_reorder from '@/assets/icons/drag-reorder.png';
import i_edit from '@/assets/icons/edit.png';
import i_error from '@/assets/icons/error.png';
import i_exclamation_mark from '@/assets/icons/exclamation-mark.png';
import i_external_link from '@/assets/icons/external-link.png';
import i_film_reel from '@/assets/icons/film-reel.png';
import i_full_screen from '@/assets/icons/full-screen.png';
import i_gender_neutral_user from '@/assets/icons/gender-neutral-user.png';
import i_hdd from '@/assets/icons/hdd.png';
import i_high_volume from '@/assets/icons/high-volume.png';
import i_horizontal_settings_mixer from '@/assets/icons/horizontal-settings-mixer.png';
import i_info from '@/assets/icons/info.png';
import i_iphone_spinner__v1 from '@/assets/icons/iphone-spinner--v1.png';
import i_keyboard from '@/assets/icons/keyboard.png';
import i_language from '@/assets/icons/language.png';
import i_laptop from '@/assets/icons/laptop.png';
import i_left from '@/assets/icons/left.png';
import i_lightning_bolt from '@/assets/icons/lightning-bolt.png';
import i_like from '@/assets/icons/like.png';
import i_list from '@/assets/icons/list.png';
import i_lock from '@/assets/icons/lock.png';
import i_mac_os from '@/assets/icons/mac-os.png';
import i_magical_scroll from '@/assets/icons/magical-scroll.png';
import i_merge_git from '@/assets/icons/merge-git.png';
import i_microphone from '@/assets/icons/microphone.png';
import i_minus from '@/assets/icons/minus.png';
import i_monitor from '@/assets/icons/monitor.png';
import i_more from '@/assets/icons/more.png';
import i_music from '@/assets/icons/music.png';
import i_music_record from '@/assets/icons/music-record.png';
import i_musical_notes from '@/assets/icons/musical-notes.png';
import i_mute from '@/assets/icons/mute.png';
import i_network from '@/assets/icons/network.png';
import i_open_book from '@/assets/icons/open-book.png';
import i_opened_folder from '@/assets/icons/opened-folder.png';
import i_pause from '@/assets/icons/pause.png';
import i_person_male from '@/assets/icons/person-male.png';
import i_play from '@/assets/icons/play.png';
import i_playlist from '@/assets/icons/playlist.png';
import i_plug from '@/assets/icons/plug.png';
import i_plus from '@/assets/icons/plus.png';
import i_power_off_button from '@/assets/icons/power-off-button.png';
import i_processor from '@/assets/icons/processor.png';
import i_refresh from '@/assets/icons/refresh.png';
import i_repeat from '@/assets/icons/repeat.png';
import i_right from '@/assets/icons/right.png';
import i_save from '@/assets/icons/save.png';
import i_scales from '@/assets/icons/scales.png';
import i_scroll from '@/assets/icons/scroll.png';
import i_search from '@/assets/icons/search.png';
import i_settings from '@/assets/icons/settings.png';
import i_smiling from '@/assets/icons/smiling.png';
import i_sound_speaker from '@/assets/icons/sound-speaker.png';
import i_stack from '@/assets/icons/stack.png';
import i_star from '@/assets/icons/star.png';
import i_stop from '@/assets/icons/stop.png';
import i_subtitles from '@/assets/icons/subtitles.png';
import i_synchronize from '@/assets/icons/synchronize.png';
import i_time_machine from '@/assets/icons/time-machine.png';
import i_trash from '@/assets/icons/trash.png';
import i_undo from '@/assets/icons/undo.png';
import i_unlock from '@/assets/icons/unlock.png';
import i_up from '@/assets/icons/up.png';
import i_up_right_arrow from '@/assets/icons/up-right-arrow.png';
import i_upload from '@/assets/icons/upload.png';
import i_user from '@/assets/icons/user.png';
import i_user_group_man_man from '@/assets/icons/user-group-man-man.png';
import i_zip from '@/assets/icons/zip.png';
import { cn } from '@/utils/cn';

export interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  /** Width and height; CSS size classes on className win, as before. */
  size?: number | string;
  /** Kept for compatibility: the icons have a single filled weight. */
  weight?: string;
  color?: string;
  mirrored?: boolean;
}

export type Icon = ForwardRefExoticComponent<IconProps & RefAttributes<HTMLSpanElement>>;

function icon(src: string, name: string): Icon {
  const Component = forwardRef<HTMLSpanElement, IconProps>(
    ({ size, weight: _weight, color, mirrored, className, style, ...rest }, ref) => {
      const mask = `url("${src}")`;
      const css: CSSProperties & Record<'--icon-size', string | undefined> = {
        '--icon-size': typeof size === 'number' ? `${size}px` : size,
        maskImage: mask,
        WebkitMaskImage: mask,
        backgroundColor: color,
        transform: mirrored ? 'scaleX(-1)' : undefined,
        ...style,
      };
      return (
        <span
          ref={ref}
          aria-hidden={rest['aria-label'] ? undefined : true}
          {...rest}
          className={cn('tb-icon', className)}
          style={css}
        />
      );
    },
  );
  Component.displayName = name;
  return Component;
}

export const AppleLogo = icon(i_mac_os, 'AppleLogo');
export const ArrowClockwise = icon(i_refresh, 'ArrowClockwise');
export const ArrowCounterClockwise = icon(i_undo, 'ArrowCounterClockwise');
export const ArrowLeft = icon(i_left, 'ArrowLeft');
export const ArrowRight = icon(i_right, 'ArrowRight');
export const ArrowSquareOut = icon(i_external_link, 'ArrowSquareOut');
export const ArrowUp = icon(i_up, 'ArrowUp');
export const ArrowUpRight = icon(i_up_right_arrow, 'ArrowUpRight');
export const ArrowsClockwise = icon(i_synchronize, 'ArrowsClockwise');
export const BookOpen = icon(i_open_book, 'BookOpen');
export const BookOpenText = icon(i_book, 'BookOpenText');
export const CaretDown = icon(i_chevron_down, 'CaretDown');
export const CaretRight = icon(i_chevron_right, 'CaretRight');
export const CaretUp = icon(i_chevron_up, 'CaretUp');
export const ChatCenteredText = icon(i_chat_message, 'ChatCenteredText');
export const Check = icon(i_checkmark, 'Check');
export const CheckCircle = icon(i_checked, 'CheckCircle');
export const Circle = icon(i_circled, 'Circle');
export const CircleNotch = icon(i_iphone_spinner__v1, 'CircleNotch');
export const ClipboardText = icon(i_clipboard, 'ClipboardText');
export const ClockCounterClockwise = icon(i_time_machine, 'ClockCounterClockwise');
export const ClosedCaptioning = icon(i_subtitles, 'ClosedCaptioning');
export const Cloud = icon(i_cloud, 'Cloud');
export const CloudSlash = icon(i_cloud_cross, 'CloudSlash');
export const Copy = icon(i_copy, 'Copy');
export const CopySimple = icon(i_copy, 'CopySimple');
export const Cpu = icon(i_processor, 'Cpu');
export const Cube = icon(i_box, 'Cube');
export const DiceFive = icon(i_dice, 'DiceFive');
export const Disc = icon(i_music_record, 'Disc');
export const DotsSix = icon(i_drag_reorder, 'DotsSix');
export const DotsSixVertical = icon(i_drag_reorder, 'DotsSixVertical');
export const DotsThree = icon(i_more, 'DotsThree');
export const DownloadSimple = icon(i_download, 'DownloadSimple');
export const Faders = icon(i_horizontal_settings_mixer, 'Faders');
export const FileAudio = icon(i_music, 'FileAudio');
export const FileText = icon(i_document, 'FileText');
export const FileZip = icon(i_zip, 'FileZip');
export const FilmSlate = icon(i_clapperboard, 'FilmSlate');
export const FilmStrip = icon(i_film_reel, 'FilmStrip');
export const FloppyDisk = icon(i_save, 'FloppyDisk');
export const FolderOpen = icon(i_opened_folder, 'FolderOpen');
export const GearSix = icon(i_settings, 'GearSix');
export const GithubLogo = icon(i_merge_git, 'GithubLogo');
export const Graph = icon(i_network, 'Graph');
export const HardDrive = icon(i_hdd, 'HardDrive');
export const Heart = icon(i_like, 'Heart');
export const Info = icon(i_info, 'Info');
export const Keyboard = icon(i_keyboard, 'Keyboard');
export const Laptop = icon(i_laptop, 'Laptop');
export const Lightning = icon(i_lightning_bolt, 'Lightning');
export const ListChecks = icon(i_checklist, 'ListChecks');
export const ListNumbers = icon(i_list, 'ListNumbers');
export const ListPlus = icon(i_playlist, 'ListPlus');
export const Lock = icon(i_lock, 'Lock');
export const LockOpen = icon(i_unlock, 'LockOpen');
export const MagicWand = icon(i_magical_scroll, 'MagicWand');
export const MagnifyingGlass = icon(i_search, 'MagnifyingGlass');
export const Microphone = icon(i_microphone, 'Microphone');
export const MicrophoneSlash = icon(i_block_microphone, 'MicrophoneSlash');
export const Minus = icon(i_minus, 'Minus');
export const Monitor = icon(i_monitor, 'Monitor');
export const Moon = icon(i_crescent_moon, 'Moon');
export const MusicNotes = icon(i_musical_notes, 'MusicNotes');
export const Pause = icon(i_pause, 'Pause');
export const Pencil = icon(i_edit, 'Pencil');
export const PencilSimple = icon(i_edit, 'PencilSimple');
export const PencilSimpleLine = icon(i_edit, 'PencilSimpleLine');
export const PersonArmsSpread = icon(i_person_male, 'PersonArmsSpread');
export const Play = icon(i_play, 'Play');
export const Plug = icon(i_plug, 'Plug');
export const Plugs = icon(i_disconnected, 'Plugs');
export const Plus = icon(i_plus, 'Plus');
export const Power = icon(i_power_off_button, 'Power');
export const RadioButton = icon(i_circled_dot, 'RadioButton');
export const Repeat = icon(i_repeat, 'Repeat');
export const Scales = icon(i_scales, 'Scales');
export const Scissors = icon(i_cut, 'Scissors');
export const Scroll = icon(i_scroll, 'Scroll');
export const SlidersHorizontal = icon(i_horizontal_settings_mixer, 'SlidersHorizontal');
export const Smiley = icon(i_smiling, 'Smiley');
export const Sparkle = icon(i_christmas_star, 'Sparkle');
export const SpeakerHifi = icon(i_sound_speaker, 'SpeakerHifi');
export const SpeakerHigh = icon(i_high_volume, 'SpeakerHigh');
export const SpeakerSlash = icon(i_mute, 'SpeakerSlash');
export const Square = icon(i_stop, 'Square');
export const Stack = icon(i_stack, 'Stack');
export const Star = icon(i_star, 'Star');
export const Stop = icon(i_stop, 'Stop');
export const Subtitles = icon(i_subtitles, 'Subtitles');
export const Translate = icon(i_language, 'Translate');
export const Trash = icon(i_trash, 'Trash');
export const UploadSimple = icon(i_upload, 'UploadSimple');
export const UserMinus = icon(i_user, 'UserMinus');
export const UserPlus = icon(i_gender_neutral_user, 'UserPlus');
export const Users = icon(i_user_group_man_man, 'Users');
export const Warning = icon(i_error, 'Warning');
export const WarningCircle = icon(i_exclamation_mark, 'WarningCircle');
export const Waveform = icon(i_audio_wave, 'Waveform');
export const X = icon(i_delete_sign, 'X');
export const XCircle = icon(i_cancel, 'XCircle');
export const WindowMaximize = icon(i_full_screen, 'WindowMaximize');
export const WindowRestore = icon(i_collapse, 'WindowRestore');

/** Kept so the app root needs no change; icons need no shared defaults. */
export function IconDefaults({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
