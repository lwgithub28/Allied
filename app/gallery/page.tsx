"use client";
import React, { useState } from "react";
import Image from "next/image";
import CommonBanner from "../common/comonbanner";
import "./style.css";
// UBends
import Ubends1 from "../assests/all-products/U Bends/U Bends-1.webp";
import Ubends2 from "../assests/all-products/U Bends/U Bends-2.webp";
import Ubends3 from "../assests/all-products/U Bends/U Bends-3.webp";
import Ubends4 from "../assests/all-products/U Bends/U Bends-4.webp";
// Air Pre Heater Tube
import AirPreHeaterTubeSheet1 from "../assests/all-products/Air Pre Heater Tube Sheet/Air Pre Heater Tube Sheet 1.webp";
import AirPreHeaterTubeSheet2 from "../assests/all-products/Air Pre Heater Tube Sheet/Air Pre Heater Tube Sheet 2.webp";
import AirPreHeaterTubeSheet3 from "../assests/all-products/Air Pre Heater Tube Sheet/Air Pre Heater Tube Sheet 3.webp";
import AirPreHeaterTubeSheet4 from "../assests/all-products/Air Pre Heater Tube Sheet/Air Pre Heater Tube Sheet 4.webp";
import AirPreHeaterTubeSheet5 from "../assests/all-products/Air Pre Heater Tube Sheet/Air Pre Heater Tube Sheet.webp";
import AirPreHeaterTubeSheet6 from "../assests/all-products/Air Pre Heater Tube Sheet/Air Pre Heater with Casing.webp";
// Steam Air Pre Heater
import SteamAirPreHeater1 from "../assests/all-products/Steam Air Pre Heater/Steam AIr Pre Heater.webp";
import SteamAirPreHeater2 from "../assests/all-products/Steam Air Pre Heater/Steam Air Pre Heater 2.webp";
import SteamAirPreHeater3 from "../assests/all-products/Steam Air Pre Heater/Steam Air Pre Heater 3.webp";
// Blow Down Tank
import BlowDownTank1 from "../assests/all-products/Blow Down Tank/Blow Down Tank1.webp";
import BlowDownTank2 from "../assests/all-products/Blow Down Tank/Blow Down Tank2.webp";
import BlowDownTank3 from "../assests/all-products/Blow Down Tank/Blow Down Tank3.webp";
// Boiler Internal
import BoilerInternal1 from "../assests/all-products/Boiler Internal/Boiler Internals.webp";
import BoilerInternal2 from "../assests/all-products/Boiler Internal/Boiler Internals 2.webp";
import BoilerInternal3 from "../assests/all-products/Boiler Internal/Boiler Internals 3.webp";
import BoilerInternal4 from "../assests/all-products/Boiler Internal/Boiler Internals 4.webp";
import BoilerInternal5 from "../assests/all-products/Boiler Internal/Boiler Internals 5.webp";
// Boiler Shell, Boiler Tank, Boiler Drum
import BoilerShellBoilerTankBoilerDrum1 from "../assests/all-products/Boiler Shell, Boiler Tank, Boiler Drum/Boiler Drum.webp";
import BoilerShellBoilerTankBoilerDrum2 from "../assests/all-products/Boiler Shell, Boiler Tank, Boiler Drum/Boiler Shell.webp";
import BoilerShellBoilerTankBoilerDrum3 from "../assests/all-products/Boiler Shell, Boiler Tank, Boiler Drum/Tanks.webp";
import BoilerShellBoilerTankBoilerDrum4 from "../assests/all-products/Boiler Shell, Boiler Tank, Boiler Drum/Tanks 2.webp";
// CI Gilled Economiser
import CIGilledEconomiser1 from "../assests/all-products/CI Gilled Economiser/Gilled Economiser.webp";
import CIGilledEconomiser2 from "../assests/all-products/CI Gilled Economiser/Gilled Economiser Skid.webp";
import CIGilledEconomiser3 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser.webp";
import CIGilledEconomiser4 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 2.webp";
import CIGilledEconomiser5 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 3.webp";
import CIGilledEconomiser6 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 4.webp";
import CIGilledEconomiser7 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 5.webp";
import CIGilledEconomiser8 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 6.webp";
import CIGilledEconomiser9 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 7.webp";
import CIGilledEconomiser10 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 8.webp";
import CIGilledEconomiser11 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 10.webp";
import CIGilledEconomiser12 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 11.webp";
import CIGilledEconomiser13 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 12.webp";
import CIGilledEconomiser14 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 13.webp";
import CIGilledEconomiser15 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 14.webp";
import CIGilledEconomiser16 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 15.webp";
import CIGilledEconomiser17 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 16.webp";
import CIGilledEconomiser18 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 17.webp";
import CIGilledEconomiser19 from "../assests/all-products/CI Gilled Economiser/CI Gilled Economiser 18.webp";

// Condensate Pots
import CondensatePots1 from "../assests/all-products/Condensate Pots/Condensate Pots1.webp";
import CondensatePots2 from "../assests/all-products/Condensate Pots/Condensate Pots2.webp";

// CRM
import CRM1 from "../assests/all-products/CRM/CRM1.webp";
import CRM2 from "../assests/all-products/CRM/CRM2.webp";
import CRM3 from "../assests/all-products/CRM/CRM3.webp";
import CRM4 from "../assests/all-products/CRM/CRM4.webp";
import CRM5 from "../assests/all-products/CRM/CRM5.webp";
import CRM6 from "../assests/all-products/CRM/CRM6.webp";
import CRM7 from "../assests/all-products/CRM/CRM7.webp";
import CRM8 from "../assests/all-products/CRM/CRM8.webp";
// Cyclone
import Cyclone1 from "../assests/all-products/Cyclone/Part Cyclone.webp";
import Cyclone2 from "../assests/all-products/Cyclone/Part Cyclone 3.webp";
// De-Aerator Head
import DeAeratorHead1 from "../assests/all-products/De-Aerator Head/De-Aerator Head1.webp";
import DeAeratorHead2 from "../assests/all-products/De-Aerator Head/De-Aerator Head2.webp";
import DeAeratorHead3 from "../assests/all-products/De-Aerator Head/De-Aerator Head3.webp";
import DeAeratorHead4 from "../assests/all-products/De-Aerator Head/De-Aerator Head4.webp";
import DeAeratorHead5 from "../assests/all-products/De-Aerator Head/De-Aerator Head5.webp";
import DeAeratorHead6 from "../assests/all-products/De-Aerator Head/De-Aerator Head6.webp";
// De-Aerator Head
import EconomiserDucting1 from "../assests/all-products/Economiser Ducting/Economiser Ducting 1.webp";
import EconomiserDucting2 from "../assests/all-products/Economiser Ducting/Economiser Ducting 2.webp";
import EconomiserDucting3 from "../assests/all-products/Economiser Ducting/Economiser Ducting 3.webp";
import EconomiserDucting4 from "../assests/all-products/Economiser Ducting/Economiser Ducting 4.webp";
import EconomiserDucting5 from "../assests/all-products/Economiser Ducting/Economiser Ducting 5.webp";
import EconomiserDucting6 from "../assests/all-products/Economiser Ducting/Economiser Ducting 6.webp";
import EconomiserDucting7 from "../assests/all-products/Economiser Ducting/Economiser Ducting 7.webp";
import EconomiserDucting8 from "../assests/all-products/Economiser Ducting/Economiser Ducting 8.webp";
import EconomiserDucting9 from "../assests/all-products/Economiser Ducting/Economiser Ducting 9.webp";
import EconomiserDucting10 from "../assests/all-products/Economiser Ducting/Economiser Ducting 10.webp";
import EconomiserDucting11 from "../assests/all-products/Economiser Ducting/Economiser Ducting 11.webp";
// Elbow, Flange, Dish & Reducer
import ElbowFlangeDishReducer1 from "../assests/all-products/Elbow, Flange, Dish & Reducer/Elbow/Elbows 1.webp";
import ElbowFlangeDishReducer2 from "../assests/all-products/Elbow, Flange, Dish & Reducer/Elbow/Elbows 2.webp";
import ElbowFlangeDishReducer3 from "../assests/all-products/Elbow, Flange, Dish & Reducer/End Caps/End Caps 1.webp";
import ElbowFlangeDishReducer4 from "../assests/all-products/Elbow, Flange, Dish & Reducer/End Caps/End Caps 2.webp";
import ElbowFlangeDishReducer5 from "../assests/all-products/Elbow, Flange, Dish & Reducer/End Caps/End Cap 3.webp";
import ElbowFlangeDishReducer6 from "../assests/all-products/Elbow, Flange, Dish & Reducer/End Caps/End Cap 4.webp";
import ElbowFlangeDishReducer7 from "../assests/all-products/Elbow, Flange, Dish & Reducer/Flange/Flanges 1.webp";
import ElbowFlangeDishReducer8 from "../assests/all-products/Elbow, Flange, Dish & Reducer/Flange/Flanges 2.webp";
import ElbowFlangeDishReducer9 from "../assests/all-products/Elbow, Flange, Dish & Reducer/Reducer/Reducer .webp";
import ElbowFlangeDishReducer10 from "../assests/all-products/Elbow, Flange, Dish & Reducer/Reducer/Reducers 1.webp";
import ElbowFlangeDishReducer11 from "../assests/all-products/Elbow, Flange, Dish & Reducer/Reducer/Reducers 2.webp";
import ElbowFlangeDishReducer12 from "../assests/all-products/Elbow, Flange, Dish & Reducer/Reducer/Reducer 3.webp";
import ElbowFlangeDishReducer13 from "../assests/all-products/Elbow, Flange, Dish & Reducer/Socket Weld/Socket Weld Fittings.webp";
// Expansion Bellow
import ExpansionBellow1 from "../assests/all-products/Expansion Bellow/Expansion Bellow 1.webp";
import ExpansionBellow2 from "../assests/all-products/Expansion Bellow/Expansion Bellow 2.webp";
import ExpansionBellow3 from "../assests/all-products/Expansion Bellow/Expansion Bellow 3.webp";
import ExpansionBellow4 from "../assests/all-products/Expansion Bellow/Expansion Bellow 4.webp";
import ExpansionBellow5 from "../assests/all-products/Expansion Bellow/Expansion Bellow 5.webp";
import ExpansionBellow6 from "../assests/all-products/Expansion Bellow/Bellow/Bellow Sheets 1.webp";
import ExpansionBellow7 from "../assests/all-products/Expansion Bellow/Bellow/Bellow Sheets 2.webp";
import ExpansionBellow8 from "../assests/all-products/Expansion Bellow/Bellow/Bellow Sheets 3.webp";
import ExpansionBellow9 from "../assests/all-products/Expansion Bellow/Bellow/Bellow Sheets 4.webp";
import ExpansionBellow10 from "../assests/all-products/Expansion Bellow/Bellow/Bellow Sheets 5.webp";
import ExpansionBellow11 from "../assests/all-products/Expansion Bellow/Bellow/Bellow under Fabrication 2.webp";
// Flash Vessel
import FlashVessel1 from "../assests/all-products/Flash Vessel/Flash Vessel1.webp";
import FlashVessel2 from "../assests/all-products/Flash Vessel/Flash Vessel2.webp";
import FlashVessel3 from "../assests/all-products/Flash Vessel/Flash Vessel3.webp";
import FlashVessel4 from "../assests/all-products/Flash Vessel/Jacked Vessel/Jacketed Vessel 1.webp";
import FlashVessel5 from "../assests/all-products/Flash Vessel/Jacked Vessel/Jacketed Vessel 2.webp";
import FlashVessel6 from "../assests/all-products/Flash Vessel/Jacked Vessel/Jacketed Vessel 3.webp";
import FlashVessel7 from "../assests/all-products/Flash Vessel/Jacked Vessel/Jacketed Vessel 4.webp";
// Furnace Wall Opening Tube
import FurnaceWallOpeningTube1 from "../assests/all-products/Furnace Wall Opening Tube/Furnace 1.webp";
import FurnaceWallOpeningTube2 from "../assests/all-products/Furnace Wall Opening Tube/Furnace 2.webp";
import FurnaceWallOpeningTube3 from "../assests/all-products/Furnace Wall Opening Tube/Furnace 3.webp";
import FurnaceWallOpeningTube4 from "../assests/all-products/Furnace Wall Opening Tube/Furnace 4.webp";
import FurnaceWallOpeningTube5 from "../assests/all-products/Furnace Wall Opening Tube/Furnace Panel Opening.webp";
import FurnaceWallOpeningTube6 from "../assests/all-products/Furnace Wall Opening Tube/Furnace Wall Opening.webp";
import FurnaceWallOpeningTube7 from "../assests/all-products/Furnace Wall Opening Tube/Furnace Wall Tubes 2.webp";
import FurnaceWallOpeningTube8 from "../assests/all-products/Furnace Wall Opening Tube/Furnace Welding 2.webp";
import FurnaceWallOpeningTube9 from "../assests/all-products/Furnace Wall Opening Tube/Furnace Welding.webp";
import FurnaceWallOpeningTube10 from "../assests/all-products/Furnace Wall Opening Tube/Manipulated Panel Opening.webp";
import FurnaceWallOpeningTube11 from "../assests/all-products/Furnace Wall Opening Tube/Manipulated Tubes with Opening 1.webp";
import FurnaceWallOpeningTube12 from "../assests/all-products/Furnace Wall Opening Tube/Manipulated Tubes with Opening 2.webp";
import FurnaceWallOpeningTube13 from "../assests/all-products/Furnace Wall Opening Tube/Manipulated Tubes with Opening.webp";
import FurnaceWallOpeningTube14 from "../assests/all-products/Furnace Wall Opening Tube/Tube Panel with Opening.webp";
// Headers
import Headers1 from "../assests/all-products/Headers/Header Extension 2.webp";
import Headers2 from "../assests/all-products/Headers/Header Extension.webp";
import Headers3 from "../assests/all-products/Headers/Header.webp";
import Headers4 from "../assests/all-products/Headers/Headers 1.webp";
import Headers5 from "../assests/all-products/Headers/Headers.webp";
import Headers6 from "../assests/all-products/Headers/Steam Distribution Header 2.webp";
// Manipulated Tubes
import ManipulatedTubes1 from "../assests/all-products/Manipulated Tube & Panels/Bent Pipes.webp";
import ManipulatedTubes2 from "../assests/all-products/Manipulated Tube & Panels/Boiler Bent Tubes.webp";
import ManipulatedTubes3 from "../assests/all-products/Manipulated Tube & Panels/Boiler Tubes.webp";
import ManipulatedTubes4 from "../assests/all-products/Manipulated Tube & Panels/Main Bank Tubes.webp";
import ManipulatedTubes5 from "../assests/all-products/Manipulated Tube & Panels/Manipulated Tubes.webp";
import ManipulatedTubes6 from "../assests/all-products/Manipulated Tube & Panels/Panel Welding Process.webp";
import ManipulatedTubes7 from "../assests/all-products/Manipulated Tube & Panels/Panels 2.webp";
import ManipulatedTubes8 from "../assests/all-products/Manipulated Tube & Panels/Panels 3.webp";
import ManipulatedTubes9 from "../assests/all-products/Manipulated Tube & Panels/Panels 4.webp";
import ManipulatedTubes10 from "../assests/all-products/Manipulated Tube & Panels/Panels.webp";
import ManipulatedTubes11 from "../assests/all-products/Manipulated Tube & Panels/Swagged End Tubes.webp";
import ManipulatedTubes12 from "../assests/all-products/Manipulated Tube & Panels/Tailor made U bend.webp";
import ManipulatedTubes13 from "../assests/all-products/Manipulated Tube & Panels/Tubes with Lugs.webp";
// Oil Cooler Tube
import OilCoolerTubeSheet1 from "../assests/all-products/Oil Cooler Tube/Oil Cooler Tube Sheet 1.webp";
import OilCoolerTubeSheet2 from "../assests/all-products/Oil Cooler Tube/Oil Cooler Tube Sheet 2.webp";
import OilCoolerTubeSheet3 from "../assests/all-products/Oil Cooler Tube/Oil Cooler Tube Sheet 3.webp";
import OilCoolerTubeSheet4 from "../assests/all-products/Oil Cooler Tube/Oil Cooler with Part Tubes 1.webp";
import OilCoolerTubeSheet5 from "../assests/all-products/Oil Cooler Tube/Oil Cooler with Part Tubes 2.webp";
import OilCoolerTubeSheet6 from "../assests/all-products/Oil Cooler Tube/Oil Cooler with Part Tubes 3.webp";
import OilCoolerTubeSheet7 from "../assests/all-products/Oil Cooler Tube/Oil Cooler with Part Tubes 4.webp";
import OilCoolerTubeSheet8 from "../assests/all-products/Oil Cooler Tube/Oil Cooler with Part Tubes.webp";
import OilCoolerTubeSheet9 from "../assests/all-products/Oil Cooler Tube/Tube Bundle (Oil Cooler).webp";

// Pipes & Tubes
import PipesTubes1 from "../assests/all-products/Pipes & Tubes/Pipes & Tubes 1.webp";
import PipesTubes2 from "../assests/all-products/Pipes & Tubes/Pipes & Tubes 2.webp";
import PipesTubes3 from "../assests/all-products/Pipes & Tubes/Pipes & Tubes 3.webp";
import PipesTubes4 from "../assests/all-products/Pipes & Tubes/Pipes & Tubes 4.webp";
import PipesTubes5 from "../assests/all-products/Pipes & Tubes/Pipes & Tubes 5.webp";
import PipesTubes6 from "../assests/all-products/Pipes & Tubes/Pipes & Tubes 6.webp";
import PipesTubes7 from "../assests/all-products/Pipes & Tubes/Pipes & Tubes 7.webp";
// Reversal Chamber
import ReversalChamber1 from "../assests/all-products/Reversal Chamber/Reversal Chamber 1.webp";
import ReversalChamber2 from "../assests/all-products/Reversal Chamber/Reversal Chamber 2.webp";
import ReversalChamber3 from "../assests/all-products/Reversal Chamber/Reversal Chamber 3.webp";
import ReversalChamber4 from "../assests/all-products/Reversal Chamber/Reversal Chamber 4.webp";
import ReversalChamber5 from "../assests/all-products/Reversal Chamber/Reversal Chamber 5.webp";
// Seperator
import Seperator1 from "../assests/all-products/Seperator/Steam Seperator 1.webp";
import Seperator2 from "../assests/all-products/Seperator/Steam Seperator 2.webp";
import Seperator3 from "../assests/all-products/Seperator/Moisture Seperator 2.webp";
import Seperator4 from "../assests/all-products/Seperator/Moisture Seperator 1.webp";
import Seperator5 from "../assests/all-products/Seperator/Moisture Separator 3.webp";
// Spout
import Spout1 from "../assests/all-products/Spout/Spout 1.webp";
import Spout2 from "../assests/all-products/Spout/Spout 2.webp";
import Spout3 from "../assests/all-products/Spout/Spout 3.webp";
import Spout4 from "../assests/all-products/Spout/Spout 4.webp";
import Spout5 from "../assests/all-products/Spout/Spout 5.webp";
import Spout6 from "../assests/all-products/Spout/Spout 6.webp";
import Spout7 from "../assests/all-products/Spout/Spout 7.webp";
import Spout8 from "../assests/all-products/Spout/Spout 8.webp";
import Spout9 from "../assests/all-products/Spout/Spout 9.webp";
import Spout10 from "../assests/all-products/Spout/Spout 10.webp";
import Spout11 from "../assests/all-products/Spout/Spout 11.webp";
import Spout12 from "../assests/all-products/Spout/Spout 12.webp";
import Spout13 from "../assests/all-products/Spout/Spout 13.webp";
import Spout14 from "../assests/all-products/Spout/Spout 14.webp";
import Spout15 from "../assests/all-products/Spout/Spout 15.webp";
import Spout16 from "../assests/all-products/Spout/Spout 16.webp";
import Spout17 from "../assests/all-products/Spout/Spout 17.webp";
import Spout18 from "../assests/all-products/Spout/Spout 18.webp";
import Spout19 from "../assests/all-products/Spout/Spout 19.webp";
import Spout20 from "../assests/all-products/Spout/Spout 20.webp";
import Spout21 from "../assests/all-products/Spout/Spout 21.webp";
import Spout22 from "../assests/all-products/Spout/Spout 22.webp";
import Spout23 from "../assests/all-products/Spout/Spout 23.webp";
// Strainer
import Strainer1 from "../assests/all-products/Strainer/In Line Strainer 2.webp";
import Strainer2 from "../assests/all-products/Strainer/In Line Strainer.webp";
import Strainer3 from "../assests/all-products/Strainer/Y Type Stainers.webp";
import Strainer4 from "../assests/all-products/Strainer/Y-Type Strainer.webp";
// Studded Panel
import StuddedPanel1 from "../assests/all-products/Studded Panel/Studded Bent Tubes.webp";
import StuddedPanel2 from "../assests/all-products/Studded Panel/Studded Panel 1.webp";
import StuddedPanel3 from "../assests/all-products/Studded Panel/Studded Panel 2.webp";
import StuddedPanel4 from "../assests/all-products/Studded Panel/Studded Panel 3.webp";
import StuddedPanel5 from "../assests/all-products/Studded Panel/Studded Panel 4.webp";
import StuddedPanel6 from "../assests/all-products/Studded Panel/Studded Panel 5.webp";
import StuddedPanel7 from "../assests/all-products/Studded Panel/Studded Panel 6.webp";
import StuddedPanel8 from "../assests/all-products/Studded Panel/Studded Panel 7.webp";
import StuddedPanel9 from "../assests/all-products/Studded Panel/Studded Panel 8.webp";
import StuddedPanel10 from "../assests/all-products/Studded Panel/Studded Panel 9.webp";
import StuddedPanel11 from "../assests/all-products/Studded Panel/Studded Tubes.webp";
import StuddedPanel12 from "../assests/all-products/Studded Panel/Studded Panel 10.webp";
// Thermowell
import Thermowell1 from "../assests/all-products/Thermowells/Thermowell.webp";
import Thermowell2 from "../assests/all-products/Thermowells/Thermowells 1.webp";
import Thermowell3 from "../assests/all-products/Thermowells/Thermowells 2.webp";
import Thermowell4 from "../assests/all-products/Thermowells/Thermowells 3.webp";
// Travlling Grate
import TravllingGrate1 from "../assests/all-products/Travlling Grate/Travelling Grate Bed and Structure.webp";
import TravllingGrate2 from "../assests/all-products/Travlling Grate/Travelling Grate Chain Assembely.webp";
// Vaporiser Coil & Furnace
import VaporiserCoilFurnace from "../assests/all-products/Vaporiser Coils and Furnace/Vaporiser Coils and Furnace.webp";
// Vent Pipe
import VentPipe1 from "../assests/all-products/Vent Pipe/Vent Pipe 1.webp";
import VentPipe2 from "../assests/all-products/Vent Pipe/Vent Pipe 2.webp";
import VentPipe3 from "../assests/all-products/Vent Pipe/Vent Pipe 3.webp";
import VentPipe4 from "../assests/all-products/Vent Pipe/Vent Pipe 4.webp";
import VentPipe5 from "../assests/all-products/Vent Pipe/Vent Pipe 5.webp";
// Vessel
import Vessel1 from "../assests/all-products/Vessel/Vessel 1.webp";
import Vessel2 from "../assests/all-products/Vessel/Vessel 2.webp";
import Vessel3 from "../assests/all-products/Vessel/Vessel 3.webp";
import Vessel4 from "../assests/all-products/Vessel/Vessel 4.webp";
import Vessel5 from "../assests/all-products/Vessel/Vessel 5.webp";
// More Products
import Accessories from "../assests/more-products/Accessories.webp";
import BentHeaderStubs from "../assests/more-products/Bent Header Stubs.webp";
import CNGGasSkid from "../assests/more-products/CNG Gas Skid.webp";
import CNGSkid from "../assests/more-products/CNG Skid.webp";
import ChainLink from "../assests/more-products/Chain Link.webp";
import Cone from "../assests/more-products/Cone.webp";
import Connector from "../assests/more-products/Connector.webp";
import FabricatedScrew from "../assests/more-products/Fabricated Screw.webp";
import FeederBox from "../assests/more-products/Feeder Box.webp";
import FlowIndicator from "../assests/more-products/Flow Indicator.webp";
import HeatExchanger from "../assests/more-products/Heat Exchanger.webp";
import LevelGauge from "../assests/more-products/Level Gauge.webp";
import MultiportValvesTesting from "../assests/more-products/Multiport Valves Testing.webp";
import PartCoil from "../assests/more-products/Part Coil.webp";
import PetcokeFeederLeveller from "../assests/more-products/Petcoke Feeder Leveller.webp";
import PipelineAccessories from "../assests/more-products/Pipeline Accessories.webp";
import Reducer from "../assests/more-products/Reducer.webp";
import SamplingCooler from "../assests/more-products/Sampling Cooler.webp";
import Siphon from "../assests/more-products/Siphon.webp";
import TubeSheet from "../assests/more-products/Tube Sheet.webp";
import UBend from "../assests/more-products/U-Bend.webp";
import VariousBends from "../assests/more-products/Various Bends.webp";

// Define product type
interface Product {
  id: number;
  category: string;
  img: string;
}
const categories: string[] = [
  "U Bends",
  "Air Pre Heater Tube Sheet",
  "Steam Air Pre Heater",
  "Blow Down Tank",
  "Boiler Internal",
  "Boiler Shell, Boiler Tank, Boiler Drum",
  "CI Gilled Economiser",
  "Condensate Pots",
  "CRM",
  "Cyclone",
  "De-Aerator Head",
  "Economiser Ducting",
  "Elbow, Flange, Dish & Reducer",
  "Expansion Bellow",
  "Flash Vessel",
  "Furnace Wall Opening Tube",
  "Headers",
  "Manipulated Tubes",
  "Oil Cooler Tube",
  "Pipes & Tubes",
  "Reversal Chamber",
  "Seperator",
  "Spout",
  "Strainer",
  "Studded Panel",
  "Thermowell",
  "Travlling Grate",
  "Vaporiser Coil & Furnace",
  "Vent Pipe",
  "Vessel",
];

const moreProducts: string[] = [
  "Accessories",
  "Bent Header Stubs",
  "CNG Gas Skid",
  "CNG Skid",
  "Chain Link",
  "Cone",
  "Connector",
  "Fabricated Screw",
  "Feeder Box",
  "Flow Indicator",
  "Heat Exchanger",
  "Level Gauge",
  "Multiport Valves Testing",
  "Part Coil",
  "Petcoke Feeder Leveller",
  "Pipeline Accessories",
  "Reducer",
  "Sampling Cooler",
  "Siphon",
  "TubeSheet",
  "U-Bend",
  "Various Bends",
];

// Example product list
const productData = [
  // More Products
  { category: "Accessories", img: Accessories },
  { category: "Bent Header Stubs", img: BentHeaderStubs },
  { category: "CNG Gas Skid", img: CNGGasSkid },
  { category: "CNG Skid", img: CNGSkid },
  { category: "Chain Link", img: ChainLink },
  { category: "Cone", img: Cone },
  { category: "Connector", img: Connector },
  { category: "Fabricated Screw", img: FabricatedScrew },
  { category: "Feeder Box", img: FeederBox },
  { category: "Flow Indicator", img: FlowIndicator },
  { category: "Heat Exchanger", img: HeatExchanger },
  { category: "Level Gauge", img: LevelGauge },
  { category: "Multiport Valves Testing", img: MultiportValvesTesting },
  { category: "Part Coil", img: PartCoil },
  { category: "Petcoke Feeder Leveller", img: PetcokeFeederLeveller },
  { category: "Pipeline Accessories", img: PipelineAccessories },
  { category: "Reducer", img: Reducer },
  { category: "Sampling Cooler", img: SamplingCooler },
  { category: "Siphon", img: Siphon },
  { category: "TubeSheet", img: TubeSheet },
  { category: "U-Bend", img: UBend },
  { category: "Various Bends", img: VariousBends },
  // ====================
  // U Bends
  { category: "U Bends", img: Ubends1 },
  { category: "U Bends", img: Ubends2 },
  { category: "U Bends", img: Ubends3 },
  { category: "U Bends", img: Ubends4 },
  { category: "Air Pre Heater Tube Sheet", img: AirPreHeaterTubeSheet1 },
  { category: "Air Pre Heater Tube Sheet", img: AirPreHeaterTubeSheet2 },
  { category: "Air Pre Heater Tube Sheet", img: AirPreHeaterTubeSheet3 },
  { category: "Air Pre Heater Tube Sheet", img: AirPreHeaterTubeSheet4 },
  { category: "Air Pre Heater Tube Sheet", img: AirPreHeaterTubeSheet5 },
  { category: "Air Pre Heater Tube Sheet", img: AirPreHeaterTubeSheet6 },
  { category: "Steam Air Pre Heater", img: SteamAirPreHeater1 },
  { category: "Steam Air Pre Heater", img: SteamAirPreHeater2 },
  { category: "Steam Air Pre Heater", img: SteamAirPreHeater3 },
  // Blow Down Tank
  { category: "Blow Down Tank", img: BlowDownTank1 },
  { category: "Blow Down Tank", img: BlowDownTank2 },
  { category: "Blow Down Tank", img: BlowDownTank3 },
  // Boiler Internal
  { category: "Boiler Internal", img: BoilerInternal1 },
  { category: "Boiler Internal", img: BoilerInternal2 },
  { category: "Boiler Internal", img: BoilerInternal3 },
  { category: "Boiler Internal", img: BoilerInternal4 },
  { category: "Boiler Internal", img: BoilerInternal5 },
  // Boiler Shell, Boiler Tank, Boiler Drum
  {
    category: "Boiler Shell, Boiler Tank, Boiler Drum",
    img: BoilerShellBoilerTankBoilerDrum1,
  },
  {
    category: "Boiler Shell, Boiler Tank, Boiler Drum",
    img: BoilerShellBoilerTankBoilerDrum2,
  },
  {
    category: "Boiler Shell, Boiler Tank, Boiler Drum",
    img: BoilerShellBoilerTankBoilerDrum3,
  },
  {
    category: "Boiler Shell, Boiler Tank, Boiler Drum",
    img: BoilerShellBoilerTankBoilerDrum4,
  },
  // CI Gilled Economiser
  { category: "CI Gilled Economiser", img: CIGilledEconomiser1 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser2 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser3 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser4 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser5 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser6 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser7 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser8 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser9 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser10 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser11 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser12 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser13 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser14 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser15 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser16 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser17 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser18 },
  { category: "CI Gilled Economiser", img: CIGilledEconomiser19 },
  // Condensate Pots
  { category: "Condensate Pots", img: CondensatePots1 },
  { category: "Condensate Pots", img: CondensatePots2 },
  // CRM
  { category: "CRM", img: CRM1 },
  { category: "CRM", img: CRM2 },
  { category: "CRM", img: CRM3 },
  { category: "CRM", img: CRM4 },
  { category: "CRM", img: CRM5 },
  { category: "CRM", img: CRM6 },
  { category: "CRM", img: CRM7 },
  { category: "CRM", img: CRM8 },
  // Cyclone
  { category: "Cyclone", img: Cyclone1 },
  { category: "Cyclone", img: Cyclone2 },
  // De-Aerator Head
  { category: "De-Aerator Head", img: DeAeratorHead1 },
  { category: "De-Aerator Head", img: DeAeratorHead2 },
  { category: "De-Aerator Head", img: DeAeratorHead3 },
  { category: "De-Aerator Head", img: DeAeratorHead4 },
  { category: "De-Aerator Head", img: DeAeratorHead5 },
  { category: "De-Aerator Head", img: DeAeratorHead6 },
  // Economiser Ducting
  { category: "Economiser Ducting", img: EconomiserDucting1 },
  { category: "Economiser Ducting", img: EconomiserDucting2 },
  { category: "Economiser Ducting", img: EconomiserDucting3 },
  { category: "Economiser Ducting", img: EconomiserDucting4 },
  { category: "Economiser Ducting", img: EconomiserDucting5 },
  { category: "Economiser Ducting", img: EconomiserDucting6 },
  { category: "Economiser Ducting", img: EconomiserDucting7 },
  { category: "Economiser Ducting", img: EconomiserDucting8 },
  { category: "Economiser Ducting", img: EconomiserDucting9 },
  { category: "Economiser Ducting", img: EconomiserDucting10 },
  { category: "Economiser Ducting", img: EconomiserDucting11 },
  // Elbow, Flange, Dish & Reducer
  { category: "Elbow, Flange, Dish & Reducer", img: ElbowFlangeDishReducer1 },
  { category: "Elbow, Flange, Dish & Reducer", img: ElbowFlangeDishReducer2 },
  { category: "Elbow, Flange, Dish & Reducer", img: ElbowFlangeDishReducer3 },
  { category: "Elbow, Flange, Dish & Reducer", img: ElbowFlangeDishReducer4 },
  { category: "Elbow, Flange, Dish & Reducer", img: ElbowFlangeDishReducer5 },
  { category: "Elbow, Flange, Dish & Reducer", img: ElbowFlangeDishReducer6 },
  { category: "Elbow, Flange, Dish & Reducer", img: ElbowFlangeDishReducer7 },
  { category: "Elbow, Flange, Dish & Reducer", img: ElbowFlangeDishReducer8 },
  { category: "Elbow, Flange, Dish & Reducer", img: ElbowFlangeDishReducer9 },
  { category: "Elbow, Flange, Dish & Reducer", img: ElbowFlangeDishReducer10 },
  { category: "Elbow, Flange, Dish & Reducer", img: ElbowFlangeDishReducer11 },
  { category: "Elbow, Flange, Dish & Reducer", img: ElbowFlangeDishReducer12 },
  { category: "Elbow, Flange, Dish & Reducer", img: ElbowFlangeDishReducer13 },
  // Expansion Bellow
  { category: "Expansion Bellow", img: ExpansionBellow1 },
  { category: "Expansion Bellow", img: ExpansionBellow2 },
  { category: "Expansion Bellow", img: ExpansionBellow3 },
  { category: "Expansion Bellow", img: ExpansionBellow4 },
  { category: "Expansion Bellow", img: ExpansionBellow5 },
  { category: "Expansion Bellow", img: ExpansionBellow6 },
  { category: "Expansion Bellow", img: ExpansionBellow7 },
  { category: "Expansion Bellow", img: ExpansionBellow8 },
  { category: "Expansion Bellow", img: ExpansionBellow9 },
  { category: "Expansion Bellow", img: ExpansionBellow10 },
  { category: "Expansion Bellow", img: ExpansionBellow11 },
  // Flash Vessel
  { category: "Flash Vessel", img: FlashVessel1 },
  { category: "Flash Vessel", img: FlashVessel2 },
  { category: "Flash Vessel", img: FlashVessel3 },
  { category: "Flash Vessel", img: FlashVessel4 },
  { category: "Flash Vessel", img: FlashVessel5 },
  { category: "Flash Vessel", img: FlashVessel6 },
  { category: "Flash Vessel", img: FlashVessel7 },
  // Furnace Wall Opening Tube
  { category: "Furnace Wall Opening Tube", img: FurnaceWallOpeningTube1 },
  { category: "Furnace Wall Opening Tube", img: FurnaceWallOpeningTube2 },
  { category: "Furnace Wall Opening Tube", img: FurnaceWallOpeningTube3 },
  { category: "Furnace Wall Opening Tube", img: FurnaceWallOpeningTube4 },
  { category: "Furnace Wall Opening Tube", img: FurnaceWallOpeningTube5 },
  { category: "Furnace Wall Opening Tube", img: FurnaceWallOpeningTube6 },
  { category: "Furnace Wall Opening Tube", img: FurnaceWallOpeningTube7 },
  { category: "Furnace Wall Opening Tube", img: FurnaceWallOpeningTube8 },
  { category: "Furnace Wall Opening Tube", img: FurnaceWallOpeningTube9 },
  { category: "Furnace Wall Opening Tube", img: FurnaceWallOpeningTube10 },
  { category: "Furnace Wall Opening Tube", img: FurnaceWallOpeningTube11 },
  { category: "Furnace Wall Opening Tube", img: FurnaceWallOpeningTube12 },
  { category: "Furnace Wall Opening Tube", img: FurnaceWallOpeningTube13 },
  { category: "Furnace Wall Opening Tube", img: FurnaceWallOpeningTube14 },
  // Headers
  { category: "Headers", img: Headers1 },
  { category: "Headers", img: Headers2 },
  { category: "Headers", img: Headers3 },
  { category: "Headers", img: Headers4 },
  { category: "Headers", img: Headers5 },
  { category: "Headers", img: Headers6 },
  // Manipulated Tubes
  { category: "Manipulated Tubes", img: ManipulatedTubes1 },
  { category: "Manipulated Tubes", img: ManipulatedTubes2 },
  { category: "Manipulated Tubes", img: ManipulatedTubes3 },
  { category: "Manipulated Tubes", img: ManipulatedTubes4 },
  { category: "Manipulated Tubes", img: ManipulatedTubes5 },
  { category: "Manipulated Tubes", img: ManipulatedTubes6 },
  { category: "Manipulated Tubes", img: ManipulatedTubes7 },
  { category: "Manipulated Tubes", img: ManipulatedTubes8 },
  { category: "Manipulated Tubes", img: ManipulatedTubes9 },
  { category: "Manipulated Tubes", img: ManipulatedTubes10 },
  { category: "Manipulated Tubes", img: ManipulatedTubes11 },
  { category: "Manipulated Tubes", img: ManipulatedTubes12 },
  { category: "Manipulated Tubes", img: ManipulatedTubes13 },
  // Oil Cooler Tube
  { category: "Oil Cooler Tube", img: OilCoolerTubeSheet1 },
  { category: "Oil Cooler Tube", img: OilCoolerTubeSheet2 },
  { category: "Oil Cooler Tube", img: OilCoolerTubeSheet3 },
  { category: "Oil Cooler Tube", img: OilCoolerTubeSheet4 },
  { category: "Oil Cooler Tube", img: OilCoolerTubeSheet5 },
  { category: "Oil Cooler Tube", img: OilCoolerTubeSheet6 },
  { category: "Oil Cooler Tube", img: OilCoolerTubeSheet7 },
  { category: "Oil Cooler Tube", img: OilCoolerTubeSheet8 },
  { category: "Oil Cooler Tube", img: OilCoolerTubeSheet9 },
  // Pipes & Tubes
  { category: "Pipes & Tubes", img: PipesTubes1 },
  { category: "Pipes & Tubes", img: PipesTubes2 },
  { category: "Pipes & Tubes", img: PipesTubes3 },
  { category: "Pipes & Tubes", img: PipesTubes4 },
  { category: "Pipes & Tubes", img: PipesTubes5 },
  { category: "Pipes & Tubes", img: PipesTubes6 },
  { category: "Pipes & Tubes", img: PipesTubes7 },
  // Reversal Chamber
  { category: "Reversal Chamber", img: ReversalChamber1 },
  { category: "Reversal Chamber", img: ReversalChamber2 },
  { category: "Reversal Chamber", img: ReversalChamber3 },
  { category: "Reversal Chamber", img: ReversalChamber4 },
  { category: "Reversal Chamber", img: ReversalChamber5 },
  // Seperator
  { category: "Seperator", img: Seperator1 },
  { category: "Seperator", img: Seperator2 },
  { category: "Seperator", img: Seperator3 },
  { category: "Seperator", img: Seperator4 },
  { category: "Seperator", img: Seperator5 },
  // Spout
  { category: "Spout", img: Spout1 },
  { category: "Spout", img: Spout2 },
  { category: "Spout", img: Spout3 },
  { category: "Spout", img: Spout4 },
  { category: "Spout", img: Spout5 },
  { category: "Spout", img: Spout6 },
  { category: "Spout", img: Spout7 },
  { category: "Spout", img: Spout8 },
  { category: "Spout", img: Spout9 },
  { category: "Spout", img: Spout10 },
  { category: "Spout", img: Spout11 },
  { category: "Spout", img: Spout12 },
  { category: "Spout", img: Spout13 },
  { category: "Spout", img: Spout14 },
  { category: "Spout", img: Spout15 },
  { category: "Spout", img: Spout16 },
  { category: "Spout", img: Spout17 },
  { category: "Spout", img: Spout18 },
  { category: "Spout", img: Spout19 },
  { category: "Spout", img: Spout20 },
  { category: "Spout", img: Spout21 },
  { category: "Spout", img: Spout22 },
  { category: "Spout", img: Spout23 },
  // Strainer
  { category: "Strainer", img: Strainer1 },
  { category: "Strainer", img: Strainer2 },
  { category: "Strainer", img: Strainer3 },
  { category: "Strainer", img: Strainer4 },
  // Studded Panel
  { category: "Studded Panel", img: StuddedPanel1 },
  { category: "Studded Panel", img: StuddedPanel2 },
  { category: "Studded Panel", img: StuddedPanel3 },
  { category: "Studded Panel", img: StuddedPanel4 },
  { category: "Studded Panel", img: StuddedPanel5 },
  { category: "Studded Panel", img: StuddedPanel6 },
  { category: "Studded Panel", img: StuddedPanel7 },
  { category: "Studded Panel", img: StuddedPanel8 },
  { category: "Studded Panel", img: StuddedPanel9 },
  { category: "Studded Panel", img: StuddedPanel10 },
  { category: "Studded Panel", img: StuddedPanel11 },
  { category: "Studded Panel", img: StuddedPanel12 },
  // Thermowell
  { category: "Thermowell", img: Thermowell1 },
  { category: "Thermowell", img: Thermowell2 },
  { category: "Thermowell", img: Thermowell3 },
  { category: "Thermowell", img: Thermowell4 },
  // Travlling Grate
  { category: "Travlling Grate", img: TravllingGrate1 },
  { category: "Travlling Grate", img: TravllingGrate2 },
  // Vaporiser Coil & Furnace
  { category: "Vaporiser Coil & Furnace", img: VaporiserCoilFurnace },
  // Vent Pipe
  { category: "Vent Pipe", img: VentPipe1 },
  { category: "Vent Pipe", img: VentPipe2 },
  { category: "Vent Pipe", img: VentPipe3 },
  { category: "Vent Pipe", img: VentPipe4 },
  { category: "Vent Pipe", img: VentPipe5 },
  // Vessel
  { category: "Vessel", img: Vessel1 },
  { category: "Vessel", img: Vessel2 },
  { category: "Vessel", img: Vessel3 },
  { category: "Vessel", img: Vessel4 },
  { category: "Vessel", img: Vessel5 },
];

type ProductWithId = Product & { id: number };

const allProducts: ProductWithId[] = productData.map((item, index) => ({
  id: index + 1,
  ...item,
  img: typeof item.img === "string" ? item.img : item.img.src, // ✅ ensure string
}));

const page: React.FC = () => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const productsPerPage = 12;

  // Handle filter change
  const handleCategoryChange = (category: string): void => {
    if (category === "All Products") {
      setSelectedCategories([]);
    } else {
      setSelectedCategories((prev) =>
        prev.includes(category)
          ? prev.filter((c) => c !== category)
          : [...prev, category]
      );
    }
    setCurrentPage(1);
  };

  // Filtered products
  const filteredProducts =
    selectedCategories.length > 0
      ? allProducts.filter((p) => selectedCategories.includes(p.category))
      : allProducts;

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );
  // ✅ Pagination Numbers with Ellipsis
  const getPaginationRange = () => {
    const delta = 2; // how many pages to show around current
    const range: (number | string)[] = [];
    const rangeWithDots: (number | string)[] = [];
    let l: number;

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push("...");
    }

    for (let i of range) {
      rangeWithDots.push(i);
    }

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...");
    }

    return [1, ...rangeWithDots, totalPages].filter(
      (v, i, arr) => v !== arr[i - 1] // avoid duplicates
    );
  };

  // ✅ Open modal at clicked index
  const handleImageClick = (index: number) => {
    setCurrentIndex(index);
    setShowModal(true);
  };

  // ✅ Navigate in modal
  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? filteredProducts.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === filteredProducts.length - 1 ? 0 : prev + 1
    );
  };
  return (
    <>
      <div id="our-services">
        {/* BANNER */}
        <CommonBanner
          title="Our Gallery"
          description="Discover our range of precision-engineered industrial solutions
                through real-world visuals. Our gallery highlights the quality,
                innovation, and craftsmanship that go into every product we
                deliver."
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "/" },
            { label: "Gallery" },
          ]}
        />
        {/* SHOWCASE */}
        <section id="showcase">
          <div className="container">
            <div className="row">
              <h5 className="small-head">Showcase</h5>
              <h2 className="main-head">Product Showcase</h2>
              <p className="textdesc">
                Discover our range of precision-engineered industrial solutions
                through real-world visuals. Our gallery highlights the quality,
                innovation, and craftsmanship that go into every product we
                deliver.
              </p>
            </div>
            <div className="row top">
              <div className="row">
                {/* Sidebar Filters */}
                <div className="col-md-4 left">
                  <h5>Categories in Gallery</h5>
                  <ul className="all-categories-list">
                    {/* All Products option */}
                    <li>
                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={selectedCategories.length === 0}
                          onChange={() => handleCategoryChange("All Products")}
                          id="all-products"
                        />
                        <label
                          className="form-check-label fw-semibold"
                          htmlFor="all-products"
                        >
                          All Products
                        </label>
                      </div>
                    </li>

                    {/* Main categories */}
                    {categories.map((cat) => (
                      <li key={cat}>
                        <div className="form-check">
                          <input
                            type="checkbox"
                            className="form-check-input"
                            checked={selectedCategories.includes(cat)}
                            onChange={() => handleCategoryChange(cat)}
                            id={cat}
                          />
                          <label className="form-check-label" htmlFor={cat}>
                            {cat}
                          </label>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="border"></div>
                  <div className="more-products">
                    <h5>More Products</h5>
                    <ul className="more-products-list">
                      {moreProducts.map((cat) => (
                        <li key={cat}>
                          <div className="form-check">
                            <input
                              type="checkbox"
                              className="form-check-input"
                              checked={selectedCategories.includes(cat)}
                              onChange={() => handleCategoryChange(cat)}
                              id={cat}
                            />
                            <label className="form-check-label" htmlFor={cat}>
                              {cat}
                            </label>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Product Grid */}
                <div className="col-md-8 right">
                  <h5>{filteredProducts.length} Products Available</h5>
                  <div className="row">
                    {currentProducts.map((p, idx) => (
                      <div key={p.id} className="col-sm-6 col-md-4 mb-4">
                        <div
                          className="product-card"
                          onClick={() => handleImageClick(startIndex + idx)}
                        >
                          <Image
                            src={p.img}
                            alt={p.category}
                            width={300}
                            height={200}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* ✅ Pagination Controls */}
                  {totalPages > 1 && (
                    <nav>
                      <ul className="pagination justify-content-center">
                        <li
                          className={`page-item ${
                            currentPage === 1 ? "disabled" : ""
                          }`}
                        >
                          <button
                            className="page-link previous"
                            onClick={() =>
                              setCurrentPage((p) => Math.max(p - 1, 1))
                            }
                          >
                            Previous
                          </button>
                        </li>

                        {getPaginationRange().map((page, idx) => (
                          <li
                            key={idx}
                            className={`page-item ${
                              page === currentPage
                                ? "active"
                                : page === "..."
                                ? "disabled"
                                : ""
                            }`}
                          >
                            {page === "..." ? (
                              <span className="page-link">...</span>
                            ) : (
                              <button
                                className="page-link"
                                onClick={() => setCurrentPage(Number(page))}
                              >
                                {page}
                              </button>
                            )}
                          </li>
                        ))}

                        <li
                          className={`page-item ${
                            currentPage === totalPages ? "disabled" : ""
                          }`}
                        >
                          <button
                            className="page-link next"
                            onClick={() =>
                              setCurrentPage((p) => Math.min(p + 1, totalPages))
                            }
                          >
                            Next
                          </button>
                        </li>
                      </ul>
                    </nav>
                  )}
                </div>
              </div>
              {/* ✅ Bootstrap Modal */}
              {showModal && (
                <div
                  className="modal show fade"
                  style={{
                    display: "block",
                    backgroundColor: "rgba(0,0,0,0.6)",
                  }}
                >
                  <div className="modal-dialog modal-lg modal-dialog-centered">
                    <div className="modal-content">
                      <div className="modal-header">
                        <button
                          type="button"
                          className="btn-close"
                          onClick={() => setShowModal(false)}
                        ></button>
                      </div>
                      <div className="modal-body text-center position-relative">
                        <Image
                          src={filteredProducts[currentIndex].img}
                          alt={filteredProducts[currentIndex].category}
                          className="img-fluid rounded"
                        />

                        {/* Prev Button */}
                        {/* <button
                          className="btn btn-dark position-absolute top-50 start-0 translate-middle-y"
                          style={{ opacity: 0.7 }}
                          onClick={handlePrev}
                        >
                          ‹
                        </button> */}

                        {/* Next Button */}
                        {/* <button
                          className="btn btn-dark position-absolute top-50 end-0 translate-middle-y"
                          style={{ opacity: 0.7 }}
                          onClick={handleNext}
                        >
                          ›
                        </button> */}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default page;
