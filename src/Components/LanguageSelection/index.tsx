import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { OptionButton } from '../OptionButton';
import Text from '../Text';
import Row from '../Row';
import { useTranslation } from 'react-i18next';

interface OptionSelectionProps {
  title: string;
  data: string[];
  onChange: (selected: Record<string, boolean>) => void;
  containerStyle?: object;
  id?: string;
  length?: number;
}

export const OptionSelection: React.FC<OptionSelectionProps> = ({
  title,
  data,
  onChange,
  containerStyle,
  id,
  length
}) => {
  const { t } = useTranslation('onboarding');
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, boolean>
  >({});

  const handleToggle = (option: string): void => {
    const updated = {
      ...selectedOptions,
      [option]: !selectedOptions[option],
    };
    setSelectedOptions(updated);
    onChange(updated);
  };

  const getTranslatedOption = (option: string): string => {
    // Sports
    switch (option) {
      case 'Swimming': return t('hobbies.sportsOptions.swimming');
      case 'Basketball': return t('hobbies.sportsOptions.basketball');
      case 'Soccer': return t('hobbies.sportsOptions.soccer');
      case 'Football': return t('hobbies.sportsOptions.football');
      case 'Tennis': return t('hobbies.sportsOptions.tennis');
      case 'Volleyball': return t('hobbies.sportsOptions.volleyball');
      case 'Baseball': return t('hobbies.sportsOptions.baseball');
      case 'Cycling': return t('hobbies.sportsOptions.cycling');
      case 'Running': return t('hobbies.sportsOptions.running');
      case 'Hiking': return t('hobbies.sportsOptions.hiking');
      case 'Skiing': return t('hobbies.sportsOptions.skiing');
      case 'Snowboarding': return t('hobbies.sportsOptions.snowboarding');
      case 'Rock climbing': return t('hobbies.sportsOptions.rockClimbing');
      case 'Surfing': return t('hobbies.sportsOptions.surfing');
      case 'Skateboarding': return t('hobbies.sportsOptions.skateboarding');
      case 'Martial arts': return t('hobbies.sportsOptions.martialArts');
      case 'Yoga': return t('hobbies.sportsOptions.yoga');
      case 'Golf': return t('hobbies.sportsOptions.golf');
      case 'Archery': return t('hobbies.sportsOptions.archery');
      case 'Badminton': return t('hobbies.sportsOptions.badminton');
      case 'Table tennis': return t('hobbies.sportsOptions.tableTennis');
      case 'Cricket': return t('hobbies.sportsOptions.cricket');
      case 'Horseback': return t('hobbies.sportsOptions.horseback');
      case 'Riding': return t('hobbies.sportsOptions.riding');
      case 'Fishing': return t('hobbies.sportsOptions.fishing');
      case 'Kayaking': return t('hobbies.sportsOptions.kayaking');
      case 'Sailing': return t('hobbies.sportsOptions.sailing');
      case 'Canoeing': return t('hobbies.sportsOptions.canoeing');
      case 'CrossFit': return t('hobbies.sportsOptions.crossfit');
      case 'Fencing': return t('hobbies.sportsOptions.fencing');
      case 'Softball': return t('hobbies.sportsOptions.softball');
      case 'Hunting': return t('hobbies.sportsOptions.hunting');

      // Art / Creative
      case 'Painting': return t('hobbies.artOptions.painting');
      case 'Drawing': return t('hobbies.artOptions.drawing');
      case 'Photography': return t('hobbies.artOptions.photography');
      case 'Sculpting': return t('hobbies.artOptions.sculpting');
      case 'Pottery': return t('hobbies.artOptions.pottery');
      case 'Calligraphy': return t('hobbies.artOptions.calligraphy');
      case 'Graphic design': return t('hobbies.artOptions.graphicDesign');
      case 'Animation': return t('hobbies.artOptions.animation');
      case 'Writing': return t('hobbies.artOptions.writing');
      case 'Poetry': return t('hobbies.artOptions.poetry');
      case 'Creative writing': return t('hobbies.artOptions.creativeWriting');
      case 'Acting': return t('hobbies.artOptions.acting');
      case 'Singing': return t('hobbies.artOptions.singing');
      case 'Gardening': return t('hobbies.artOptions.gardening');
      case 'Music production': return t('hobbies.artOptions.musicProduction');
      case 'Film making': return t('hobbies.artOptions.filmMaking');
      case 'Knitting': return t('hobbies.artOptions.knitting');
      case 'Dancing': return t('hobbies.artOptions.dancing');
      case 'Woodworking': return t('hobbies.artOptions.woodworking');
      case 'Sewing': return t('hobbies.artOptions.sewing');
      case 'Crafting': return t('hobbies.artOptions.crafting');
      case 'Origami': return t('hobbies.artOptions.origami');
      case 'Playing musical instruments (Ex: Guitar, Piano, Violin)': return t('hobbies.artOptions.playingInstruments');

      // Intellect
      case 'Reading': return t('hobbies.intellectOptions.reading');
      case 'Puzzles (Ex: Crosswords, Sudoku)': return t('hobbies.intellectOptions.puzzles');
      case 'Chess': return t('hobbies.intellectOptions.chess');
      case 'Learning new languages': return t('hobbies.intellectOptions.learningLanguages');
      case 'Blogging': return t('hobbies.intellectOptions.blogging');
      case 'Coding/Programming': return t('hobbies.intellectOptions.coding');
      case 'Astronomy': return t('hobbies.intellectOptions.astronomy');
      case 'History research': return t('hobbies.intellectOptions.historyResearch');
      case 'Geocaching': return t('hobbies.intellectOptions.geocaching');
      case 'Philosophy': return t('hobbies.intellectOptions.philosophy');
      case 'Debate': return t('hobbies.intellectOptions.debate');
      case 'Public speaking': return t('hobbies.intellectOptions.publicSpeaking');
      case 'Public service': return t('hobbies.intellectOptions.publicService');
      case 'Volunteering': return t('hobbies.intellectOptions.volunteering');
      case 'Watching documentaries': return t('hobbies.intellectOptions.documentaries');

      // Lifestyle / Culinary
      case 'Cooking': return t('hobbies.culinaryOptions.cooking');
      case 'Baking': return t('hobbies.culinaryOptions.baking');
      case 'Mixology': return t('hobbies.culinaryOptions.mixology');
      case 'Wine tasting': return t('hobbies.culinaryOptions.wineTasting');
      case 'Gardening (Herb, Vegetable, or Flower)': return t('hobbies.culinaryOptions.gardeningSpecial');
      case 'Homebrewing': return t('hobbies.culinaryOptions.homebrewing');
      case 'Fermenting': return t('hobbies.culinaryOptions.fermenting');
      case 'Traveling': return t('hobbies.culinaryOptions.traveling');
      case 'Collecting (Ex., stamps, coins)': return t('hobbies.culinaryOptions.collecting');
      case 'DIY projects': return t('hobbies.culinaryOptions.diyProjects');
      case 'Home improvement': return t('hobbies.culinaryOptions.homeImprovement');
      case 'Interior design': return t('hobbies.culinaryOptions.interiorDesign');
      case 'Animal care (Pet Sitting, Dog Walking)': return t('hobbies.culinaryOptions.animalCare');
      case 'Potluck organizing': return t('hobbies.culinaryOptions.potluckOrganizing');

      // Fitness / Wellness
      case 'Meditation': return t('hobbies.fitnessOptions.meditation');
      case 'Pilates': return t('hobbies.fitnessOptions.pilates');
      case 'Martial arts (e.g., Karate, Taekwondo, Judo)': return t('hobbies.fitnessOptions.martialArts');
      case 'Aerobics': return t('hobbies.fitnessOptions.aerobics');
      case 'Zumba': return t('hobbies.fitnessOptions.zumba');
      case 'Jogging/Running': return t('hobbies.fitnessOptions.joggingRunning');
      case 'Weightlifting': return t('hobbies.fitnessOptions.weightlifting');
      case 'Stretching': return t('hobbies.fitnessOptions.stretching');
      case 'Mindfulness practices': return t('hobbies.fitnessOptions.mindfulness');
      case 'Aromatherapy': return t('hobbies.fitnessOptions.aromatherapy');
      case 'Nutrition planning': return t('hobbies.fitnessOptions.nutritionPlanning');
      case 'Health & wellness coaching': return t('hobbies.fitnessOptions.healthCoaching');

      // Adventure / Exploration
      case 'Camping': return t('hobbies.adventureOptions.camping');
      case 'Backpacking': return t('hobbies.adventureOptions.backpacking');
      case 'Road tripping': return t('hobbies.adventureOptions.roadTripping');
      case 'Drone flying': return t('hobbies.adventureOptions.droneFlying');
      case 'Photography (Travel and Nature)': return t('hobbies.adventureOptions.travelPhotography');
      case 'Birdwatching': return t('hobbies.adventureOptions.birdwatching');
      case 'Urban exploration': return t('hobbies.adventureOptions.urbanExploration');
      case 'Wildlife observation': return t('hobbies.adventureOptions.wildlifeObservation');

      // Tech / Gaming
      case 'Video gaming': return t('hobbies.techOptions.videoGaming');
      case 'Virtual reality gaming': return t('hobbies.techOptions.vrGaming');
      case 'Esports': return t('hobbies.techOptions.esports');
      case 'Drones': return t('hobbies.techOptions.drones');
      case 'App development': return t('hobbies.techOptions.appDevelopment');
      case 'Game development': return t('hobbies.techOptions.gameDevelopment');
      case 'Robotics': return t('hobbies.techOptions.robotics');
      case '3D printing': return t('hobbies.techOptions.threeDPrinting');
      case 'Augmented reality': return t('hobbies.techOptions.augmentedReality');
      case 'VR/AR exploration': return t('hobbies.techOptions.vrArExploration');
      case 'Electronic music production': return t('hobbies.techOptions.electronicMusicProduction');

      // Community / Social
      case 'Meetup groups': return t('hobbies.communityOptions.meetupGroups');
      case 'Charity work': return t('hobbies.communityOptions.charityWork');
      case 'Networking': return t('hobbies.communityOptions.networking');
      case 'Organizing events': return t('hobbies.communityOptions.organizingEvents');
      case 'Blogging / Vlogging': return t('hobbies.communityOptions.bloggingVlogging');
      case 'Event planning': return t('hobbies.communityOptions.eventPlanning');
      case 'Book clubs': return t('hobbies.communityOptions.bookClubs');
      case 'Debate teams': return t('hobbies.communityOptions.debateTeams');
      case 'Hosting dinner parties': return t('hobbies.communityOptions.dinnerParties');
      case 'Social media (Content creation, Influencing)': return t('hobbies.communityOptions.socialMedia');
      case 'Mentoring': return t('hobbies.communityOptions.mentoring');

      // Shared "Other"
      case 'Other': return t('hobbies.others');
      default:
        return option;
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <Text
        size={18}
        family="JosefinSans"
        weight="semibold"
        style={styles.title}>
        {title}
      </Text>
      <View style={styles.optionList}>
        {data.map((option: string, index: number) => (
          <TouchableOpacity activeOpacity={0.7} onPress={() => handleToggle(option)} key={option} style={styles.optionItem}>
            <OptionButton
              check={selectedOptions[option] || false}
              setCheck={() => handleToggle(option)}
              containerStyle={{ marginTop: heightPixel(5) }}
            />
            <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap' }}>
              {id && (
                <Text
                  size={14}
                  family="PlusJakartaSans"
                  style={styles.optionText}>
                  {
                    (index == (length || 0) - 1) ?
                      getTranslatedOption(option) :
                      `${index + 1}. ${getTranslatedOption(option)}`
                  }
                </Text>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: widthPixel(13),
    paddingHorizontal: widthPixel(13),
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#5494DA',
    borderRadius: widthPixel(20),
  },
  title: {
    marginBottom: widthPixel(3),
  },
  optionList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  optionItem: {
    width: '44.5%',
    flexDirection: 'row',
    marginBottom: widthPixel(5),
  },
  optionText: {
    // paddingRight: widthPixel(5),
    marginLeft: widthPixel(5),
  },
});
